import {
  SimulationActivity,
  SimulationDeal,
  SimulationEvent,
  SimulationLead,
  SimulationOpportunity,
  SimulationSpeed,
  SimulationState,
} from '../types/simulation';

export interface ISimulationService {
  start(): void;
  pause(): void;
  setSpeed(speed: SimulationSpeed): void;
  executeTick(): void;
  getState(): SimulationState;
  getLeads(): SimulationLead[];
  getOpportunities(): SimulationOpportunity[];
  getDeals(): SimulationDeal[];
  getActivities(): SimulationActivity[];
  getEvents(): SimulationEvent[];
  subscribe(listener: (event: SimulationEvent | null, state: SimulationState) => void): () => void;
  resetSimulation(seed?: number): void;
}
