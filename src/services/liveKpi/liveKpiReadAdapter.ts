/**
 * LeadPilot Live-KPI Read Adapter (Gate G19 — Ebene C)
 *
 * Einzige zulässige Stelle im Frontend für den Lese- und Realtime-Zugriff auf
 * die sichere Projektionstabelle public.live_kpi_public_feed.
 *
 * Greift ausschließlich auf die Projektion zu, niemals auf interne Basistabellen.
 */

import { supabase } from '@/services/db/supabaseClient';

export type LiveKpiReadStatus = 'unconfigured' | 'loading' | 'live' | 'offline' | 'error';

export interface LiveKpiSnapshot {
  id: string;
  kpiId: string;
  value: number;
  unit: string;
  occurredAt: string;
  qualityStatus: 'valid' | 'degraded';
  sourceSystem: string;
  ingestedAt: string;
}

export interface LiveKpiSubscription {
  unsubscribe(): void;
}

/**
 * Wandelt eine Rohzeile aus public.live_kpi_public_feed in einen typisierten LiveKpiSnapshot um.
 */
function mapRowToSnapshot(row: any): LiveKpiSnapshot | null {
  if (!row || typeof row !== 'object') {
    return null;
  }

  const numValue = typeof row.value === 'number' ? row.value : parseFloat(String(row.value));
  if (isNaN(numValue)) {
    return null;
  }

  return {
    id: String(row.id || ''),
    kpiId: String(row.kpi_id || ''),
    value: numValue,
    unit: String(row.unit || ''),
    occurredAt: String(row.occurred_at || ''),
    qualityStatus: row.quality_status === 'degraded' ? 'degraded' : 'valid',
    sourceSystem: String(row.source_system || ''),
    ingestedAt: String(row.ingested_at || ''),
  };
}

/**
 * Liest den neuesten Live-KPI-Wert für eine gegebene kpiId aus public.live_kpi_public_feed.
 * Gibt null zurück, falls Supabase nicht konfiguriert ist oder noch kein Datensatz existiert.
 */
export async function fetchLatestLiveKpi(kpiId: string): Promise<LiveKpiSnapshot | null> {
  if (!supabase) {
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('live_kpi_public_feed')
      .select('id, kpi_id, value, unit, occurred_at, quality_status, source_system, ingested_at')
      .eq('kpi_id', kpiId)
      .order('occurred_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.warn(`[LiveKpiReadAdapter] Error fetching live KPI "${kpiId}":`, error.message);
      return null;
    }

    if (!data) {
      return null;
    }

    return mapRowToSnapshot(data);
  } catch (err) {
    console.warn(`[LiveKpiReadAdapter] Unexpected exception fetching live KPI "${kpiId}":`, err);
    return null;
  }
}

/**
 * Abonniert Realtime-INSERTs auf public.live_kpi_public_feed für die gewünschte kpiId.
 * Liefert ein Subscription-Objekt mit einer deterministischen unsubscribe()-Methode.
 */
export function subscribeToLiveKpi(
  kpiId: string,
  onEvent: (snapshot: LiveKpiSnapshot) => void,
  onConnectionStatus: (status: 'subscribed' | 'offline' | 'error') => void,
): LiveKpiSubscription {
  if (!supabase) {
    onConnectionStatus('offline');
    return {
      unsubscribe() {
        // no-op wenn kein Supabase vorhanden
      },
    };
  }

  const client = supabase;
  const channelId = `live-kpi-${kpiId}-${Math.random().toString(36).substring(2, 9)}`;
  const channel = client
    .channel(channelId)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'live_kpi_public_feed',
        filter: `kpi_id=eq.${kpiId}`,
      },
      (payload) => {
        if (payload && payload.new) {
          const snapshot = mapRowToSnapshot(payload.new);
          if (snapshot) {
            onEvent(snapshot);
          }
        }
      }
    )
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        onConnectionStatus('subscribed');
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        onConnectionStatus('error');
      } else if (status === 'CLOSED') {
        onConnectionStatus('offline');
      }
    });

  let unsubscribed = false;

  return {
    unsubscribe() {
      if (unsubscribed) return;
      unsubscribed = true;
      try {
        client.removeChannel(channel);
      } catch (err) {
        console.warn(`[LiveKpiReadAdapter] Error removing channel "${channelId}":`, err);
      }
    },
  };
}
