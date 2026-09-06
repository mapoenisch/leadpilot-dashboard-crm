import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { PROFILE_ROWS, NOTE_PROFIL } from '@/domain/execData';
import { Building2, Landmark, Users2, ShieldCheck, Scale, Calendar, FileText } from 'lucide-react';

export function CompanyProfilePage() {
  const profileMap = Object.fromEntries(PROFILE_ROWS);
  const stammkapitalVal = profileMap['Stammkapital'] ? profileMap['Stammkapital'].split(' ')[0] : '—';
  const handelsregisterVal = profileMap['Handelsregister'] || '—';

  // Gesellschafterliste für Anteilsbalken parsen
  const shareholders = [
    { name: 'Marc Pönisch', share: 40.0, role: 'Co-Founder & CEO', color: '#00D9C6' },
    { name: 'Tobias Heine', share: 40.0, role: 'Co-Founder & CTO', color: '#7CEFE6' },
    { name: 'TGFS', share: 12.5, role: 'Technologiegründerfonds Sachsen', color: '#3AAFA9' },
    { name: 'HTGF', share: 5.0, role: 'High-Tech Gründerfonds', color: '#2B7A78' },
    { name: 'Business Angels', share: 2.5, role: 'Angel Pool', color: '#17252A' },
  ];

  return (
    <div className="overview-v2-container" data-testid="company-profile-matrix">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Unternehmen & Governance"
        title="Unternehmenssteckbrief"
        description="Stammdaten, Gesellschaftsstruktur und rechtliche Eckdaten der LeadPilot GmbH."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">{handelsregisterVal}</Badge>
            <Badge variant="neutral">GmbH Leipzig</Badge>
            <Badge variant="mint">Faktenblatt v1.1</Badge>
          </div>
        }
      />

      {/* Top Cockpit Telemetrie-Streifen */}
      <div
        className="overview-v2-panel"
        style={{
          padding: 'var(--space-4) var(--space-5)',
          background: 'linear-gradient(135deg, rgba(12, 28, 24, 0.9) 0%, rgba(6, 16, 14, 0.9) 100%)',
          border: '1px solid rgba(0, 217, 198, 0.25)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-5)',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(0, 217, 198, 0.1)',
              border: '1px solid rgba(0, 217, 198, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-primary)',
            }}
          >
            <Building2 size={20} />
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)' }}>
              Firma & Rechtsform
            </div>
            <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>
              {profileMap['Firmenname']} · {profileMap['Rechtsform']?.split(',')[0]}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>
              Gründung
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--color-text)' }}>
              {profileMap['Gründungsdatum']?.split('(')[0]?.trim()}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>
              Standort
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--color-text)' }}>
              Leipzig, Deutschland
            </div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>
              Status
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--color-primary)' }}>
              Aktiv & Operativ
            </div>
          </div>
        </div>
      </div>

      {/* 4 Thematische Cyberpunk-Panels */}
      <div className="overview-v2-profile-grid">
        {/* Panel 1: Register- & Stammdaten */}
        <div className="overview-v2-panel" style={{ padding: 'var(--space-5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Scale size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
                Rechtliche Stammdaten
              </h3>
            </div>
            <Badge variant="cyan">Handelsregister B</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: '13px' }}>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Firmenname</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', marginTop: '2px' }}>{profileMap['Firmenname']}</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Rechtsform & Register</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px', lineHeight: 1.4 }}>{profileMap['Rechtsform']}</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Sitz & Geschäftsanschrift</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px' }}>{profileMap['Sitz & Adresse']}</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Unternehmensgegenstand</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px', lineHeight: 1.45 }}>{profileMap['Gegenstand des Unternehmens']}</div>
            </div>
          </div>
        </div>

        {/* Panel 2: Kapitalstruktur & Geschäftsführung */}
        <div className="overview-v2-panel" style={{ padding: 'var(--space-5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Landmark size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
                Kapital & Vertretungsorgane
              </h3>
            </div>
            <Badge variant="mint">Kapitalerhöhung Q1 2024</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', fontSize: '13px' }}>
            <div style={{ padding: 'var(--space-3)', background: 'rgba(0, 217, 198, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0, 217, 198, 0.15)' }}>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Eingetragenes Stammkapital</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)', marginTop: '4px' }}>
                <span style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>
                  {stammkapitalVal} €
                </span>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  (ursprünglich 25.000 €)
                </span>
              </div>
            </div>

            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Geschäftsführung (Vertretungsberechtigte)</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', marginTop: '4px', fontSize: '14px' }}>
                {profileMap['Geschäftsführung']}
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                Gemeinschaftliche Geschäftsführungs- und Vertretungsbefugnis
              </div>
            </div>

            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Beurkundung & Notariat</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px', fontSize: '12.5px' }}>
                Gesellschaftsvertrag vom 21. Juli 2022
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: Gesellschafterkreis mit visueller Verteilung */}
        <div className="overview-v2-panel" style={{ padding: 'var(--space-5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Users2 size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
                Gesellschafterkreis & Beteiligungen
              </h3>
            </div>
            <Badge variant="neutral">5 Gesellschafter</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {shareholders.map((s) => (
              <div key={s.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '3px', fontSize: '12.5px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{s.name} <span style={{ color: 'var(--color-text-muted)', fontWeight: 400, fontSize: '11.5px' }}>({s.role})</span></span>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-primary)' }}>{s.share.toFixed(1)} %</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${s.share}%`, height: '100%', background: 'linear-gradient(90deg, #00D9C6 0%, #7CEFE6 100%)', borderRadius: '3px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel 4: Governance & Audit-Pfad */}
        <div className="overview-v2-panel" style={{ padding: 'var(--space-5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <ShieldCheck size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
                Governance & Datenkonsistenz
              </h3>
            </div>
            <Badge variant="cyan">Verbindlicher Stand</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)' }}>
              <FileText size={16} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '12.5px' }}>Faktenblatt v1.1</div>
                <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>Single Source of Truth für sämtliche Kennzahlen und Registerdaten</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)' }}>
              <Calendar size={16} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '12.5px' }}>Geschäftsjahr 2025/2026</div>
                <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>Abschlussstichtag: 31. Dezember 2025</div>
              </div>
            </div>

            <div style={{ color: 'var(--color-text-muted)', fontSize: '12.5px', lineHeight: 1.45, marginTop: '4px' }}>
              Die LeadPilot GmbH ist vollumfänglich im Handelsregister des Amtsgerichts Leipzig verzeichnet und unterliegt deutschem Gesellschaftsrecht.
            </div>
          </div>
        </div>
      </div>

      {/* Vollständige Stammdaten als strukturierte Cyberpunk-Matrix */}
      <div className="overview-v2-panel" style={{ padding: 0 }}>
        <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
            Vollständige Register- und Stammdaten
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {PROFILE_ROWS.map((r, i) => (
            <div
              key={r[0]}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(180px, 260px) 1fr',
                gap: 'var(--space-3)',
                padding: 'var(--space-3) var(--space-5)',
                borderBottom: i < PROFILE_ROWS.length - 1 ? '1px solid var(--color-border-soft)' : 'none',
                alignItems: 'baseline',
              }}
              className="responsive-kv-row"
            >
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12.5px', fontWeight: 600 }}>
                {r[0]}
              </div>
              <div style={{ color: 'var(--color-text)', fontSize: '13.5px', wordBreak: 'break-word', lineHeight: 1.45 }}>
                {r[1]}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Alert variant="info" title={NOTE_PROFIL.title}>
        {NOTE_PROFIL.paragraphs[0]}
      </Alert>
    </div>
  );
}
