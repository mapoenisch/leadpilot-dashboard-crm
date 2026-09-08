/**
 * Live KPI Stream Store (Gate G25 / Auftrag 041)
 *
 * Zentraler, referenzgezählter Stream-Store für Ebene-C Live-KPIs.
 * Hält pro KPI-ID genau einen geteilten Stream, einen aktuellen Snapshot
 * und maximal 30 geordnete Historienpunkte.
 *
 * Verhindert redundante Subscriptions und Memory-Leaks durch Ref-Counting.
 */

import { isSupportedLiveKpiId } from './liveKpiDefinitions';
import {
  isLiveKpiReadConfigured,
  fetchLatestLiveKpi,
  fetchLiveKpiHistory,
  subscribeToLiveKpi,
  type LiveKpiSnapshot,
  type LiveKpiReadStatus,
  type LiveKpiSubscription,
} from './liveKpiReadAdapter';

export interface LiveKpiStreamState {
  snapshot: LiveKpiSnapshot | null;
  history: readonly LiveKpiSnapshot[];
  status: LiveKpiReadStatus;
  error: Error | null;
}

export interface LiveKpiStreamStore {
  acquire(kpiId: string): () => void;
  getState(kpiId: string): LiveKpiStreamState;
  subscribe(kpiId: string, listener: () => void): () => void;
  refresh(kpiId: string): Promise<void>;
}

export interface LiveKpiStreamAdapter {
  isLiveKpiReadConfigured(): boolean;
  fetchLatestLiveKpi(kpiId: string): Promise<LiveKpiSnapshot | null>;
  fetchLiveKpiHistory(kpiId: string, sinceIso: string, limit: number): Promise<LiveKpiSnapshot[]>;
  subscribeToLiveKpi(
    kpiId: string,
    onEvent: (snapshot: LiveKpiSnapshot) => void,
    onConnectionStatus: (status: 'subscribed' | 'offline' | 'error') => void,
  ): LiveKpiSubscription;
}

interface StreamEntry {
  kpiId: string;
  refCount: number;
  state: LiveKpiStreamState;
  listeners: Set<() => void>;
  subscription: LiveKpiSubscription | null;
  historyPromise: Promise<void> | null;
}

/**
 * Vergleicht zwei Snapshots lexikografisch nach (occurredAt, ingestedAt).
 * > 0 wenn a neuer als b ist; < 0 wenn a älter ist; 0 bei Identität.
 */
function compareSnapshots(a: LiveKpiSnapshot, b: LiveKpiSnapshot): number {
  if (a.occurredAt < b.occurredAt) return -1;
  if (a.occurredAt > b.occurredAt) return 1;
  if (a.ingestedAt < b.ingestedAt) return -1;
  if (a.ingestedAt > b.ingestedAt) return 1;
  return 0;
}

function mergeIntoHistory(existing: readonly LiveKpiSnapshot[], newItem: LiveKpiSnapshot): LiveKpiSnapshot[] {
  // Duplikatprüfung
  const isDuplicate = existing.some((item) => compareSnapshots(item, newItem) === 0);
  if (isDuplicate) {
    return existing as LiveKpiSnapshot[];
  }

  const updated = [...existing, newItem].sort(compareSnapshots);
  if (updated.length > 30) {
    // Ältesten Punkt entfernen (FIFO)
    return updated.slice(updated.length - 30);
  }
  return updated;
}

function normalizeHistory(rawItems: LiveKpiSnapshot[]): LiveKpiSnapshot[] {
  const sorted = [...rawItems].sort(compareSnapshots);
  const deduped: LiveKpiSnapshot[] = [];
  for (const item of sorted) {
    if (deduped.length === 0 || compareSnapshots(deduped[deduped.length - 1], item) !== 0) {
      deduped.push(item);
    }
  }
  if (deduped.length > 30) {
    return deduped.slice(deduped.length - 30);
  }
  return deduped;
}

export function createLiveKpiStreamStore(customAdapter?: LiveKpiStreamAdapter): LiveKpiStreamStore {
  const adapter: LiveKpiStreamAdapter = customAdapter || {
    isLiveKpiReadConfigured,
    fetchLatestLiveKpi,
    fetchLiveKpiHistory,
    subscribeToLiveKpi,
  };

  const entries = new Map<string, StreamEntry>();

  function notify(entry: StreamEntry) {
    for (const listener of entry.listeners) {
      try {
        listener();
      } catch (err) {
        console.warn(`[LiveKpiStreamStore] Error in listener for "${entry.kpiId}":`, err);
      }
    }
  }

  return {
    acquire(kpiId: string): () => void {
      if (!isSupportedLiveKpiId(kpiId)) {
        return () => {};
      }

      let entry = entries.get(kpiId);
      if (!entry) {
        entry = {
          kpiId,
          refCount: 0,
          state: {
            snapshot: null,
            history: Object.freeze([]),
            status: adapter.isLiveKpiReadConfigured() ? 'loading' : 'unconfigured',
            error: null,
          },
          listeners: new Set(),
          subscription: null,
          historyPromise: null,
        };
        entries.set(kpiId, entry);
      }

      entry.refCount++;

      if (entry.refCount === 1) {
        if (!adapter.isLiveKpiReadConfigured()) {
          entry.state = {
            ...entry.state,
            status: 'unconfigured',
          };
          notify(entry);
        } else {
          entry.state = {
            ...entry.state,
            status: 'loading',
            error: null,
          };
          notify(entry);

          // 1. Initialer Historienabruf der letzten 30 Minuten
          const sinceIso = new Date(Date.now() - 30 * 60 * 1000).toISOString();
          entry.historyPromise = adapter
            .fetchLiveKpiHistory(kpiId, sinceIso, 30)
            .then((items) => {
              if (!entries.has(kpiId)) return;
              const currentEntry = entries.get(kpiId)!;
              const normalized = normalizeHistory(items);
              let newSnapshot = currentEntry.state.snapshot;
              if (newSnapshot === null && normalized.length > 0) {
                newSnapshot = normalized[normalized.length - 1];
              }
              currentEntry.state = {
                ...currentEntry.state,
                history: Object.freeze(normalized),
                snapshot: newSnapshot,
              };
              notify(currentEntry);
            })
            .catch((err) => {
              if (!entries.has(kpiId)) return;
              const currentEntry = entries.get(kpiId)!;
              currentEntry.state = {
                ...currentEntry.state,
                status: 'error',
                error: err instanceof Error ? err : new Error(String(err)),
              };
              notify(currentEntry);
            });

          // 2. Realtime-Subscription einrichten
          entry.subscription = adapter.subscribeToLiveKpi(
            kpiId,
            (incomingSnapshot) => {
              if (!entries.has(kpiId)) return;
              const currentEntry = entries.get(kpiId)!;
              const currentSnap = currentEntry.state.snapshot;

              // Tie-Breaking: nur übernehmen, wenn neuer
              const isNewer = currentSnap === null || compareSnapshots(incomingSnapshot, currentSnap) > 0;
              const updatedHistory = mergeIntoHistory(currentEntry.state.history, incomingSnapshot);

              if (isNewer) {
                currentEntry.state = {
                  ...currentEntry.state,
                  snapshot: incomingSnapshot,
                  history: Object.freeze(updatedHistory),
                  status: 'live',
                  error: null,
                };
                notify(currentEntry);
              } else if (updatedHistory !== currentEntry.state.history) {
                currentEntry.state = {
                  ...currentEntry.state,
                  history: Object.freeze(updatedHistory),
                };
                notify(currentEntry);
              }
            },
            (connStatus) => {
              if (!entries.has(kpiId)) return;
              const currentEntry = entries.get(kpiId)!;

              if (connStatus === 'subscribed') {
                currentEntry.state = {
                  ...currentEntry.state,
                  status: 'live',
                  error: null,
                };
                notify(currentEntry);

                adapter
                  .fetchLatestLiveKpi(kpiId)
                  .then((latest) => {
                    if (!entries.has(kpiId)) return;
                    const ent = entries.get(kpiId)!;
                    if (latest) {
                      const currentSnap = ent.state.snapshot;
                      const isNewer = currentSnap === null || compareSnapshots(latest, currentSnap) > 0;
                      const updatedHistory = mergeIntoHistory(ent.state.history, latest);
                      ent.state = {
                        ...ent.state,
                        snapshot: isNewer ? latest : currentSnap,
                        history: Object.freeze(updatedHistory),
                        status: 'live',
                        error: null,
                      };
                    } else {
                      ent.state = {
                        ...ent.state,
                        status: 'live',
                        error: null,
                      };
                    }
                    notify(ent);
                  })
                  .catch((err) => {
                    if (!entries.has(kpiId)) return;
                    const ent = entries.get(kpiId)!;
                    ent.state = {
                      ...ent.state,
                      status: 'error',
                      error: err instanceof Error ? err : new Error(String(err)),
                    };
                    notify(ent);
                  });
              } else if (connStatus === 'offline') {
                currentEntry.state = {
                  ...currentEntry.state,
                  status: 'offline',
                };
                notify(currentEntry);
              } else if (connStatus === 'error') {
                currentEntry.state = {
                  ...currentEntry.state,
                  status: 'error',
                  error: new Error(`Realtime-Kanal für KPI "${kpiId}" meldet Verbindungsfehler`),
                };
                notify(currentEntry);
              }
            }
          );
        }
      }

      let released = false;
      return () => {
        if (released) return;
        released = true;

        const currentEntry = entries.get(kpiId);
        if (!currentEntry) return;

        currentEntry.refCount--;
        if (currentEntry.refCount <= 0) {
          if (currentEntry.subscription) {
            currentEntry.subscription.unsubscribe();
            currentEntry.subscription = null;
          }
          currentEntry.listeners.clear();
          entries.delete(kpiId);
        }
      };
    },

    getState(kpiId: string): LiveKpiStreamState {
      if (!isSupportedLiveKpiId(kpiId)) {
        return {
          snapshot: null,
          history: Object.freeze([]),
          status: 'unconfigured',
          error: null,
        };
      }
      const entry = entries.get(kpiId);
      if (!entry) {
        return {
          snapshot: null,
          history: Object.freeze([]),
          status: adapter.isLiveKpiReadConfigured() ? 'loading' : 'unconfigured',
          error: null,
        };
      }
      return entry.state;
    },

    subscribe(kpiId: string, listener: () => void): () => void {
      if (!isSupportedLiveKpiId(kpiId)) {
        return () => {};
      }
      let entry = entries.get(kpiId);
      if (!entry) {
        entry = {
          kpiId,
          refCount: 0,
          state: {
            snapshot: null,
            history: Object.freeze([]),
            status: adapter.isLiveKpiReadConfigured() ? 'loading' : 'unconfigured',
            error: null,
          },
          listeners: new Set(),
          subscription: null,
          historyPromise: null,
        };
        entries.set(kpiId, entry);
      }
      entry.listeners.add(listener);
      return () => {
        entry.listeners.delete(listener);
      };
    },

    async refresh(kpiId: string): Promise<void> {
      if (!isSupportedLiveKpiId(kpiId) || !adapter.isLiveKpiReadConfigured()) {
        return;
      }
      const entry = entries.get(kpiId);
      if (!entry) return;

      try {
        const latest = await adapter.fetchLatestLiveKpi(kpiId);
        if (!entries.has(kpiId)) return;
        const cur = entries.get(kpiId)!;
        if (latest) {
          const isNewer = cur.state.snapshot === null || compareSnapshots(latest, cur.state.snapshot) > 0;
          const updatedHistory = mergeIntoHistory(cur.state.history, latest);
          cur.state = {
            ...cur.state,
            snapshot: isNewer ? latest : cur.state.snapshot,
            history: Object.freeze(updatedHistory),
            status: 'live',
            error: null,
          };
        } else {
          cur.state = {
            ...cur.state,
            status: 'live',
            error: null,
          };
        }
        notify(cur);
      } catch (err) {
        if (!entries.has(kpiId)) return;
        const cur = entries.get(kpiId)!;
        cur.state = {
          ...cur.state,
          status: 'error',
          error: err instanceof Error ? err : new Error(String(err)),
        };
        notify(cur);
      }
    },
  };
}

export const liveKpiStreamStore: LiveKpiStreamStore = createLiveKpiStreamStore();
