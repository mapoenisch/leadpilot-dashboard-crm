import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SimulationProvider } from '@/context/SimulationContext';
import { APP_ROUTES } from '@/app/routes';
import { LegacyRouteView } from '@/app/LegacyRouteView';
import { NotFoundPage } from '@/app/NotFoundPage';
import { ExecutiveDashboardPage } from '@/features/overview/pages/ExecutiveDashboardPage';
import { CompanyProfilePage } from '@/features/overview/pages/CompanyProfilePage';
import { YearHighlightsPage } from '@/features/overview/pages/YearHighlightsPage';
import { DataBasisPage } from '@/features/overview/pages/DataBasisPage';
import '@/services/data';

export function App() {
  return (
    <SimulationProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            {/* Root-Redirect zum Executive Dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Die 4 expliziten Overview-Page-Komponenten */}
            <Route path="/dashboard" element={<ExecutiveDashboardPage />} />
            <Route path="/company/profile" element={<CompanyProfilePage />} />
            <Route path="/company/highlights" element={<YearHighlightsPage />} />
            <Route path="/company/data-basis" element={<DataBasisPage />} />

            {/* Alle übrigen 37 fachlichen Routen via LegacyRouteView */}
            {APP_ROUTES.filter(
              (r) =>
                !['/dashboard', '/company/profile', '/company/highlights', '/company/data-basis'].includes(
                  r.path
                )
            ).map((route) => (
              <Route
                key={route.id}
                path={route.path}
                element={<LegacyRouteView viewId={route.id} />}
              />
            ))}

            {/* Explizite 404-Fallback-Route für unbekannte Pfade */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SimulationProvider>
  );
}

export default App;
