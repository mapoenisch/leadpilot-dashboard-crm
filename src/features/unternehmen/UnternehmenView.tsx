import React from 'react';
import { IdeaPage } from './pages/IdeaPage';
import { ValuePropositionPage } from './pages/ValuePropositionPage';
import { HistoryPage } from './pages/HistoryPage';
import { LocationPage } from './pages/LocationPage';

export interface UnternehmenViewProps {
  activeSubView?: string;
}

export function UnternehmenView({ activeSubView = 's-idee' }: UnternehmenViewProps) {
  if (activeSubView === 's-value') return <ValuePropositionPage />;
  if (activeSubView === 's-historie') return <HistoryPage />;
  if (activeSubView === 's-standort') return <LocationPage />;
  return <IdeaPage />;
}
