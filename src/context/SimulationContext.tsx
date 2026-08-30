import React, { createContext, useContext, useEffect, useState } from 'react';
import { ISimulationService } from '../simulation/ISimulationService';
import { simulationService } from '../simulation/simulationService';
import {
  SimulationActivity,
  SimulationDeal,
  SimulationEvent,
  SimulationLead,
  SimulationOpportunity,
  SimulationSpeed,
  SimulationState,
} from '../types/simulation';

interface SimulationContextValue {
  service: ISimulationService;
  state: SimulationState;
  leads: SimulationLead[];
  opportunities: SimulationOpportunity[];
  deals: SimulationDeal[];
  activities: SimulationActivity[];
  events: SimulationEvent[];
  start: () => void;
  pause: () => void;
  setSpeed: (speed: SimulationSpeed) => void;
  resetSimulation: () => void;
}

const SimulationContext = createContext<SimulationContextValue | null>(null);

export interface SimulationProviderProps {
  children: React.ReactNode;
  service?: ISimulationService;
}

export const SimulationProvider: React.FC<SimulationProviderProps> = ({
  children,
  service = simulationService,
}) => {
  const [state, setState] = useState<SimulationState>(service.getState());
  const [leads, setLeads] = useState<SimulationLead[]>(service.getLeads());
  const [opportunities, setOpportunities] = useState<SimulationOpportunity[]>(service.getOpportunities());
  const [deals, setDeals] = useState<SimulationDeal[]>(service.getDeals());
  const [activities, setActivities] = useState<SimulationActivity[]>(service.getActivities());
  const [events, setEvents] = useState<SimulationEvent[]>(service.getEvents());

  useEffect(() => {
    // Initial sync
    setState(service.getState());
    setLeads(service.getLeads());
    setOpportunities(service.getOpportunities());
    setDeals(service.getDeals());
    setActivities(service.getActivities());
    setEvents(service.getEvents());

    // Subscribe to tick updates
    const unsubscribe = service.subscribe((event, newState) => {
      setState(newState);
      setLeads(service.getLeads());
      setOpportunities(service.getOpportunities());
      setDeals(service.getDeals());
      setActivities(service.getActivities());
      setEvents(service.getEvents());
    });

    return () => {
      unsubscribe();
    };
  }, [service]);

  const value: SimulationContextValue = {
    service,
    state,
    leads,
    opportunities,
    deals,
    activities,
    events,
    start: () => service.start(),
    pause: () => service.pause(),
    setSpeed: (speed: SimulationSpeed) => service.setSpeed(speed),
    resetSimulation: () => service.resetSimulation(),
  };

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
};

export const useSimulation = (): SimulationContextValue => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};
