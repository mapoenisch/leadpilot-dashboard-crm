import { DeterministicRNG } from './prng';
import { SimulationEventRules, SimulationClock, SimulationClockContext } from './eventRules';
import { SalesQueueManager } from './salesQueueManager';
import { SalesQueueEntry } from '../types/salesQueue';
import {
  SimulationActivity,
  SimulationDeal,
  SimulationEvent,
  SimulationLead,
  SimulationOpportunity,
  SimulationState,
} from '../types/simulation';

export interface TickInput {
  state: SimulationState;
  rng: DeterministicRNG;
  leads: SimulationLead[];
  opportunities: SimulationOpportunity[];
  deals: SimulationDeal[];
  activities: SimulationActivity[];
  salesRepCount?: number;
  queueEntries?: SalesQueueEntry[];
}

export interface TickOutput {
  state: SimulationState;
  leads: SimulationLead[];
  opportunities: SimulationOpportunity[];
  deals: SimulationDeal[];
  activities: SimulationActivity[];
  newEvents: SimulationEvent[];
  queueEntries?: SalesQueueEntry[];
}

/**
 * Pure, headless, synchronous Domain Simulation Engine.
 * ZERO dependencies on React, window, timers, CRMRepository, or Wall-Clock APIs.
 */
export class SimulationEngine {
  public static executeTick(input: TickInput): TickOutput {
    const nextTick = input.state.tickCount + 1;
    const dayIndex = SimulationClock.getDayIndex(nextTick);
    const simulatedDate = SimulationClock.formatSimulatedDate(dayIndex);
    const salesRepCount = input.salesRepCount ?? 2;
    
    const clock: SimulationClockContext = {
      tick: nextTick,
      dayIndex,
      simulatedDate,
      seed: input.state.seed,
    };

    const newEvents: SimulationEvent[] = [];
    let updatedLeads = [...input.leads];
    let updatedOpps = [...input.opportunities];
    let updatedDeals = [...input.deals];
    let updatedActivities = [...input.activities];

    // 1. Evaluate Inbound Lead Generation Rule
    const newLeadResult = SimulationEventRules.evaluateNewLeadRule(clock, input.rng, updatedLeads);
    let totalLeadsGenerated = input.state.totalLeadsGenerated;
    if (newLeadResult) {
      updatedLeads = [newLeadResult.lead, ...updatedLeads];
      updatedActivities = [newLeadResult.activity, ...updatedActivities];
      newEvents.push(newLeadResult.event);
      totalLeadsGenerated += 1;
    }

    // 2. Process Sales Queue & Capacity (Decisions 1349-1373)
    const existingQueueEntries = input.queueEntries ?? input.state.salesQueueProjection?.entries ?? [];
    const queueResult = SalesQueueManager.processTick(
      existingQueueEntries,
      salesRepCount,
      nextTick,
      updatedLeads
    );

    // 3. Evaluate Qualification & Progression Rule
    const progressionResult = SimulationEventRules.evaluateLeadProgressionRule(
      clock,
      input.rng,
      updatedLeads,
      updatedOpps
    );

    let totalDealsWon = input.state.totalDealsWon;
    if (progressionResult) {
      if (progressionResult.updatedLead) {
        const idx = updatedLeads.findIndex((l) => l.id === progressionResult.updatedLead!.id);
        if (idx !== -1) {
          updatedLeads = [...updatedLeads];
          updatedLeads[idx] = progressionResult.updatedLead;
        }
      }
      if (progressionResult.newDeal) {
        updatedDeals = [progressionResult.newDeal, ...updatedDeals];
        totalDealsWon += 1;
      }
      if (progressionResult.activity) {
        updatedActivities = [progressionResult.activity, ...updatedActivities];
      }
      if (progressionResult.event) {
        newEvents.push(progressionResult.event);
      }
    }

    // 4. Recalculate Ebene B live metrics
    const metrics = SimulationEventRules.recalculateMetrics(
      updatedLeads,
      updatedOpps,
      updatedDeals,
      queueResult.projection
    );

    const updatedState: SimulationState = {
      ...input.state,
      tickCount: nextTick,
      dayIndex,
      simulatedDate,
      lastTickTimestamp: `${simulatedDate} (Tick #${nextTick})`,
      simulatedAt: simulatedDate,
      metrics,
      salesQueueProjection: queueResult.projection,
      totalLeadsGenerated,
      totalDealsWon,
      currentARR: metrics.liveARR,
    };

    return {
      state: updatedState,
      leads: updatedLeads,
      opportunities: updatedOpps,
      deals: updatedDeals,
      activities: updatedActivities,
      newEvents,
      queueEntries: queueResult.updatedEntries,
    };
  }
}
