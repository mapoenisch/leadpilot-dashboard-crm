import React, { useState, useEffect } from 'react';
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
  const [isMobile, setIsMobile] = useState<boolean>(typeof window !== 'undefined' ? window.innerWidth < 1024 : false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMobileDrawerOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleToggleDrawer = () => {
    setIsMobileDrawerOpen((prev) => !prev);
  };

  const handleCloseDrawer = () => {
    setIsMobileDrawerOpen(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        width: '100vw',
        maxWidth: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--color-bg)',
        fontFamily: 'var(--font-body)',
        boxSizing: 'border-box',
      }}
    >
      {/* Sidebar (Desktop static or Mobile Drawer) */}
      <Sidebar
        activeView={activeView}
        onSelectView={onSelectView}
        isMobile={isMobile}
        isMobileDrawerOpen={isMobileDrawerOpen}
        onCloseMobileDrawer={handleCloseDrawer}
      />

      {/* Main App Workspace */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          minWidth: 0,
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
        aria-hidden={isMobile && isMobileDrawerOpen}
        {...((isMobile && isMobileDrawerOpen) ? { inert: '' } : {})}
      >
        <Header
          currentViewTitle={currentViewTitle}
          categoryLabel={categoryLabel}
          onToggleMobileMenu={handleToggleDrawer}
          isMobileMenuOpen={isMobileDrawerOpen}
          isMobile={isMobile}
        />
        <SimulationBar />
        <main
          style={{
            flex: 1,
            padding: isMobile ? 'var(--space-3) var(--space-4)' : 'var(--space-5) var(--space-6)',
            overflowY: 'auto',
            overflowX: 'hidden',
            boxSizing: 'border-box',
            width: '100%',
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

