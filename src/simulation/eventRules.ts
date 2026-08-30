import { DeterministicRNG } from './prng';
import { SalesQueueProjection } from '../types/salesQueue';
import { SalesQueueManager } from './salesQueueManager';
import {
  LeadStatus,
  SimulationActivity,
  SimulationDeal,
  SimulationEvent,
  SimulationLead,
  SimulationMetrics,
  SimulationOpportunity,
} from '../types/simulation';

const SAMPLE_COMPANIES = [
  { companyName: 'Vektor Dynamics GmbH', industry: 'Maschinenbau', city: 'Stuttgart', contact: 'Klaus Lindner' },
  { companyName: 'Hansa Automation KG', industry: 'IT & Software', city: 'Hamburg', contact: 'Elena Vogl' },
  { companyName: 'Konzett Systems AG', industry: 'Großhandel', city: 'Wien', contact: 'Stefan Konzett' },
  { companyName: 'Siegfried Precision SE', industry: 'Maschinenbau', city: 'Nürnberg', contact: 'Birgit Meyer' },
  { companyName: 'Apex Logistics GmbH', industry: 'Großhandel', city: 'Köln', contact: 'Dennis Wagner' },
  { companyName: 'Aether Digital Labs', industry: 'Agenturen', city: 'München', contact: 'Laura Fischer' },
  { companyName: 'Bavaria MedTech AG', industry: 'Medizintechnik', city: 'München', contact: 'Dr. Michael Weber' },
  { companyName: 'Rhein-Main FinTech Tech', industry: 'Finanzdienstleistungen', city: 'Frankfurt', contact: 'Sabine Hoffmann' },
  { companyName: 'Nordic CleanEnergy Solutions', industry: 'Energie & Umwelt', city: 'Bremen', contact: 'Torsten Jensen' },
  { companyName: 'Sachsen Robotics GmbH', industry: 'Automatisierung', city: 'Dresden', contact: 'Katrin Krause' },
];

const LEAD_SOURCES = [
  { source: 'LinkedIn Inbound', weight: 38, avgScore: 78 },
  { source: 'SEO / Organic Search', weight: 22, avgScore: 72 },
  { source: 'Partner / Empfehlung', weight: 18, avgScore: 88 },
  { source: 'Webinare', weight: 12, avgScore: 65 },
  { source: 'Outbound E-Mail', weight: 10, avgScore: 58 },
];

// Valid LeadPilot Packages according to Faktenblatt v1.1
// Formula: Annual Value (ARR) = userCount × packagePrice × 12
const PACKAGES = [
  { name: 'Starter', pricePerUser: 49, defaultUsers: 5, arr: 5 * 49 * 12, mrr: 5 * 49 },
  { name: 'Growth', pricePerUser: 89, defaultUsers: 10, arr: 10 * 89 * 12, mrr: 10 * 89 },
  { name: 'Pro', pricePerUser: 80, defaultUsers: 14, arr: 14 * 80 * 12, mrr: 14 * 80 },
];

const OWNERS = ['Marc Pönisch', 'Tobias Heine', 'Sophie Neumann'];

/**
 * Explicit clock encapsulation & rules.
 * 1 tick = 1 day in V1 simulation cadence.
 */
export const TICKS_PER_DAY = 1;

export class SimulationClock {
  public static getDayIndex(tick: number): number {
    return Math.floor(tick / TICKS_PER_DAY);
  }

  public static formatSimulatedDate(dayIndex: number): string {
    const startYear = 2026;
    const daysInMonths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let d = dayIndex;
    let m = 0;
    let y = startYear;
    while (d >= daysInMonths[m]) {
      d -= daysInMonths[m];
      m = (m + 1) % 12;
      if (m === 0) y++;
    }
    const dayStr = String(d + 1).padStart(2, '0');
    const monthStr = String(m + 1).padStart(2, '0');
    return `${dayStr}.${monthStr}.${y}`;
  }
}

export function formatSimulatedDate(dayIndex: number): string {
  return SimulationClock.formatSimulatedDate(dayIndex);
}

export interface SimulationClockContext {
  tick: number;
  dayIndex: number;
  simulatedDate: string;
  seed: number;
}

export class SimulationEventRules {
  /**
   * Evaluates new inbound lead creation rule using PRNG and ClockContext.
   */
  public static evaluateNewLeadRule(
    clock: SimulationClockContext,
    rng: DeterministicRNG,
    existingLeads: SimulationLead[]
  ): { lead: SimulationLead; event: SimulationEvent; activity: SimulationActivity } | null {
    if (clock.tick % 2 !== 1 && rng.next() > 0.4) {
      return null;
    }

    const sample = rng.pick(SAMPLE_COMPANIES);
    const sourceObj = rng.pick(LEAD_SOURCES);
    const pkg = rng.pick(PACKAGES);
    
    const leadId = `sim-lead-s${clock.seed}-t${clock.tick}`;
    const firstName = sample.contact.split(' ')[0].toLowerCase();
    const companyClean = sample.companyName.toLowerCase().split(' ')[0].replace(/[^a-z]/g, '');
    const email = `${firstName}@${companyClean}.de`;
    
    const scoreDelta = rng.nextInt(-7, 7);
    const score = Math.min(98, Math.max(45, sourceObj.avgScore + scoreDelta));
    const estimatedValue = pkg.arr;
    const owner = rng.pick(OWNERS);

    const lead: SimulationLead = {
      id: leadId,
      contactName: sample.contact,
      companyName: sample.companyName,
      email,
      industry: sample.industry,
      city: sample.city,
      status: 'New',
      score,
      source: sourceObj.source,
      estimatedValue,
      owner,
      createdAtTick: clock.tick,
      lastUpdatedTick: clock.tick,
    };

    const timestampText = `${clock.simulatedDate} (Tick #${clock.tick})`;

    const event: SimulationEvent = {
      id: `evt-s${clock.seed}-t${clock.tick}-lead`,
      tick: clock.tick,
      dayIndex: clock.dayIndex,
      simulatedDate: clock.simulatedDate,
      type: 'NEW_LEAD',
      title: `Neuer Inbound Lead: ${lead.companyName}`,
      details: `${lead.contactName} (${lead.source}) – ICP Score: ${lead.score}/100. Erwarteter Wert: ${lead.estimatedValue.toLocaleString('de-DE')} €/Jahr (${pkg.name}-Paket).`,
      affectedLead: lead,
      timestamp: timestampText,
    };

    const activity: SimulationActivity = {
      id: `act-s${clock.seed}-t${clock.tick}-lead`,
      tick: clock.tick,
      type: 'Inbound Ingestion',
      description: `Lead über ${lead.source} empfangen. ICP Scoring: ${lead.score} Punkte.`,
      entityName: lead.companyName,
      timestamp: timestampText,
    };

    return { lead, event, activity };
  }

  /**
   * Evaluates progression of active leads through qualification stages.
   */
  public static evaluateLeadProgressionRule(
    clock: SimulationClockContext,
    rng: DeterministicRNG,
    leads: SimulationLead[],
    opportunities: SimulationOpportunity[]
  ): {
    updatedLead?: SimulationLead;
    newOpportunity?: SimulationOpportunity;
    newDeal?: SimulationDeal;
    event?: SimulationEvent;
    activity?: SimulationActivity;
  } | null {
    const activeLeads = leads.filter((l) => l.status !== 'Won' && l.status !== 'Lost' && l.status !== 'Disqualified');
    if (activeLeads.length === 0) return null;

    const targetLead = rng.pick(activeLeads);
    let newStatus: LeadStatus = targetLead.status;
    let eventType: SimulationEvent['type'] = 'ACTIVITY_LOGGED';
    let title = '';
    let details = '';

    const timestampText = `${clock.simulatedDate} (Tick #${clock.tick})`;

    if (targetLead.status === 'New') {
      newStatus = targetLead.score >= 60 ? 'MQL' : 'Disqualified';
      eventType = newStatus === 'MQL' ? 'QUALIFIED_MQL' : 'ACTIVITY_LOGGED';
      title = newStatus === 'MQL' ? `Lead als MQL qualifiziert: ${targetLead.companyName}` : `Lead disqualifiziert: ${targetLead.companyName}`;
      details = newStatus === 'MQL' ? `${targetLead.contactName} erfüllt ICP-Kriterien (Score: ${targetLead.score}).` : `ICP-Mismatch (Score < 60).`;
    } else if (targetLead.status === 'MQL') {
      newStatus = 'SQL';
      eventType = 'QUALIFIED_SQL';
      title = `MQL ➔ SQL Aufstieg: ${targetLead.companyName}`;
      details = `Erstgespräch erfolgreich. Demotermin vereinbart durch ${targetLead.owner}.`;
    } else if (targetLead.status === 'SQL') {
      newStatus = 'Hot';
      eventType = 'QUALIFIED_HOT';
      title = `Opportunity Signal (Hot): ${targetLead.companyName}`;
      details = `Entscheider-Pitch erfolgreich. Angebot wird erstellt.`;
    } else if (targetLead.status === 'Hot') {
      const pkg = rng.pick(PACKAGES);
      const isWon = rng.next() >= 0.35; // 65% win probability for Hot Deals

      if (isWon) {
        newStatus = 'Won';
        eventType = 'DEAL_WON';
        title = `🎉 DEAL GEWONNEN: ${targetLead.companyName}`;
        details = `Vertrag unterzeichnet! Paket: ${pkg.name} (${pkg.arr.toLocaleString('de-DE')} € ARR / ${pkg.mrr.toLocaleString('de-DE')} € MRR).`;

        const newDeal: SimulationDeal = {
          id: `sim-deal-s${clock.seed}-t${clock.tick}`,
          companyName: targetLead.companyName,
          contactName: targetLead.contactName,
          dealName: `${targetLead.companyName} – ${pkg.name}`,
          amount: pkg.arr,
          mrr: pkg.mrr,
          arr: pkg.arr,
          packageName: pkg.name,
          wonAtTick: clock.tick,
          closeDate: clock.simulatedDate,
        };

        const updatedLead: SimulationLead = {
          ...targetLead,
          status: 'Won',
          lastUpdatedTick: clock.tick,
        };

        const event: SimulationEvent = {
          id: `evt-s${clock.seed}-t${clock.tick}-won`,
          tick: clock.tick,
          dayIndex: clock.dayIndex,
          simulatedDate: clock.simulatedDate,
          type: 'DEAL_WON',
          title,
          details,
          affectedLead: updatedLead,
          affectedDeal: newDeal,
          timestamp: timestampText,
        };

        const activity: SimulationActivity = {
          id: `act-s${clock.seed}-t${clock.tick}-won`,
          tick: clock.tick,
          type: 'Deal Closed Won',
          description: `Abschluss von ${targetLead.companyName} (${pkg.name}-Paket: ${pkg.arr.toLocaleString('de-DE')} € ARR).`,
          entityName: targetLead.companyName,
          timestamp: timestampText,
        };

        return { updatedLead, newDeal, event, activity };
      } else {
        newStatus = 'Lost';
        eventType = 'DEAL_LOST';
        title = `Deal verloren: ${targetLead.companyName}`;
        details = `Kunde hat sich gegen Kauf entschieden (Budgetverschiebung auf Q4).`;

        const updatedLead: SimulationLead = {
          ...targetLead,
          status: 'Lost',
          lastUpdatedTick: clock.tick,
        };

        const event: SimulationEvent = {
          id: `evt-s${clock.seed}-t${clock.tick}-lost`,
          tick: clock.tick,
          dayIndex: clock.dayIndex,
          simulatedDate: clock.simulatedDate,
          type: 'DEAL_LOST',
          title,
          details,
          affectedLead: updatedLead,
          timestamp: timestampText,
        };

        const activity: SimulationActivity = {
          id: `act-s${clock.seed}-t${clock.tick}-lost`,
          tick: clock.tick,
          type: 'Deal Closed Lost',
          description: `Deal verloren für ${targetLead.companyName}.`,
          entityName: targetLead.companyName,
          timestamp: timestampText,
        };

        return { updatedLead, event, activity };
      }
    }

    const updatedLead: SimulationLead = {
      ...targetLead,
      status: newStatus,
      lastUpdatedTick: clock.tick,
    };

    const event: SimulationEvent = {
      id: `evt-s${clock.seed}-t${clock.tick}-prog`,
      tick: clock.tick,
      dayIndex: clock.dayIndex,
      simulatedDate: clock.simulatedDate,
      type: eventType,
      title,
      details,
      affectedLead: updatedLead,
      timestamp: timestampText,
    };

    const activity: SimulationActivity = {
      id: `act-s${clock.seed}-t${clock.tick}-prog`,
      tick: clock.tick,
      type: 'Qualification',
      description: `Status geändert auf "${newStatus}" für ${targetLead.companyName}.`,
      entityName: targetLead.companyName,
      timestamp: timestampText,
    };

    return { updatedLead, event, activity };
  }

  /**
   * Recalculates all real-time simulation metrics (Ebene B).
   * Historical base values: ARR 411.840 €, MRR 34.320 €, 66 Customers.
   */
  public static recalculateMetrics(
    leads: SimulationLead[],
    opportunities: SimulationOpportunity[],
    deals: SimulationDeal[],
    salesQueueProjection?: SalesQueueProjection,
    baseCustomers = 66,
    baseMRR = 34320,
    baseARR = 411840
  ): SimulationMetrics {
    const liveLeads = leads.length;
    const liveMQLs = leads.filter((l) => l.status === 'MQL').length;
    const liveSQLs = leads.filter((l) => l.status === 'SQL').length;
    const liveHotLeads = leads.filter((l) => l.status === 'Hot').length;
    const liveWonDeals = deals.length;
    const liveLostDeals = leads.filter((l) => l.status === 'Lost').length;
    const liveOpportunities = opportunities.length + liveSQLs + liveHotLeads;

    const pipelineSum = leads
      .filter((l) => l.status !== 'Won' && l.status !== 'Lost' && l.status !== 'Disqualified')
      .reduce((sum, l) => sum + (l.estimatedValue || 0), 0);

    const newWonARR = deals.reduce((sum, d) => sum + d.arr, 0);
    const newWonMRR = deals.reduce((sum, d) => sum + d.mrr, 0);

    const liveCustomers = baseCustomers + liveWonDeals;
    const liveMRR = baseMRR + newWonMRR;
    const liveARR = baseARR + newWonARR;

    const totalClosed = liveWonDeals + liveLostDeals;
    const conversionRate = totalClosed > 0 ? Math.round((liveWonDeals / totalClosed) * 100) : 0;

    const salesQueueMetrics = salesQueueProjection
      ? SalesQueueManager.calculateMetrics(salesQueueProjection)
      : undefined;

    return {
      liveLeads,
      liveMQLs,
      liveSQLs,
      liveHotLeads,
      liveOpportunities,
      livePipelineValue: pipelineSum,
      liveWonDeals,
      liveLostDeals,
      liveCustomers,
      liveMRR,
      liveARR,
      conversionRate,
      salesQueueMetrics,
    };
  }
}
