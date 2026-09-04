import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { IDEE, VALUE, HISTORIE, STANDORT } from '../../domain/unternehmenData';
import { BusinessIdeaSignalMap } from './components/BusinessIdeaSignalMap';
import { ValueBenefitStage } from './components/ValueBenefitStage';
import { FundingTimeline } from './components/FundingTimeline';
import { LocationAtlas } from './components/LocationAtlas';

export function UnternehmenView({ activeSubView = 's-idee' }: { activeSubView?: string }) {
  if (activeSubView === 's-value') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Unternehmen" title={VALUE.title} description="Kernvorteile und Markenversprechen." />
        <ValueBenefitStage />
      </div>
    );
  }

  if (activeSubView === 's-historie') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Unternehmen" title={HISTORIE.title} description="Gründung und Meilensteine der LeadPilot GmbH." />
        <FundingTimeline />
      </div>
    );
  }

  if (activeSubView === 's-standort') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Unternehmen" title={STANDORT.title} description={STANDORT.address} />
        <LocationAtlas />
      </div>
    );
  }

  // Default: s-idee
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Unternehmen" title={IDEE.title} description={IDEE.subtitle} />
      <BusinessIdeaSignalMap />
    </div>
  );
}
