import React from 'react';
import { ExecutiveDashboardPage } from './pages/ExecutiveDashboardPage';
import { CompanyProfilePage } from './pages/CompanyProfilePage';
import { YearHighlightsPage } from './pages/YearHighlightsPage';
import { DataBasisPage } from './pages/DataBasisPage';

export interface OverviewViewProps {
  activeSubView?: string;
}

export function OverviewView({ activeSubView = 's-exec' }: OverviewViewProps) {
  if (activeSubView === 's-profil') {
    return <CompanyProfilePage />;
  }

  if (activeSubView === 's-highlights') {
    return <YearHighlightsPage />;
  }

  if (activeSubView === 's-daten') {
    return <DataBasisPage />;
  }

  // Default / s-exec sowie defensive Weiterleitung unbekannter Werte
  return <ExecutiveDashboardPage />;
}
