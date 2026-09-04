import React from 'react';
import { LeadsPage } from './pages/LeadsPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { DealsPage } from './pages/DealsPage';
import { ActivitiesPage } from './pages/ActivitiesPage';

export interface CRMViewProps {
  activeSubView?: string;
}

export function CRMView({ activeSubView = 's-leads' }: CRMViewProps) {
  if (activeSubView === 's-companies') return <CompaniesPage />;
  if (activeSubView === 's-deals') return <DealsPage />;
  if (activeSubView === 's-activities') return <ActivitiesPage />;
  return <LeadsPage />;
}
