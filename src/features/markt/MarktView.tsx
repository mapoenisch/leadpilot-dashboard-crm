import React from 'react';
import { MarketOverviewPage } from './pages/MarketOverviewPage';
import { CompetitionPage } from './pages/CompetitionPage';
import { SwotPage } from './pages/SwotPage';

export interface MarktViewProps {
  activeSubView?: string;
}

export function MarktView({ activeSubView = 's-markt' }: MarktViewProps) {
  if (activeSubView === 's-wettbewerb') return <CompetitionPage />;
  if (activeSubView === 's-swot') return <SwotPage />;
  return <MarketOverviewPage />;
}
