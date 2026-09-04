import React from 'react';
import { HeadcountPage } from './pages/HeadcountPage';
import { HrPage } from './pages/HrPage';
import { TeamStructurePage } from './pages/TeamStructurePage';

export interface OrganisationViewProps {
  activeSubView?: string;
}

export function OrganisationView({ activeSubView = 's-headcount' }: OrganisationViewProps) {
  if (activeSubView === 's-hr') return <HrPage />;
  if (activeSubView === 's-team') return <TeamStructurePage />;
  return <HeadcountPage />;
}
