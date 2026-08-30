import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { SimulationBar } from './SimulationBar';

export interface LayoutProps {
  activeView: string;
  onSelectView: (viewId: string) => void;
  currentViewTitle: string;
  categoryLabel?: string;
  children: React.ReactNode;
}

export function Layout({ activeView, onSelectView, currentViewTitle, categoryLabel, children }: LayoutProps) {
  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden', background: 'var(--color-bg)', fontFamily: 'var(--font-body)' }}>
      <Sidebar activeView={activeView} onSelectView={onSelectView} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <Header currentViewTitle={currentViewTitle} categoryLabel={categoryLabel} />
        <SimulationBar />
        <main style={{ flex: 1, padding: 'var(--space-6) var(--space-8)', overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
