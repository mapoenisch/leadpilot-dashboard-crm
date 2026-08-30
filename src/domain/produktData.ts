export const FUNKTION = {
  title: 'Produkt & Funktionsweise',
  modules: [
    { name: 'Smart Lead Capture', desc: 'Erfasst Inbound-Leads automatisch aus Webformularen, Messen, E-Mails und LinkedIn Ads.' },
    { name: 'KI Lead Scoring v1.5', desc: 'Bewertet Leads anhand von Firmografie, ICP-Fit und Verhalten automatisch von 0 bis 100.' },
    { name: 'Nurturing Sequenzen', desc: 'Führt automatisierte Outreach- und Follow-up-Reihen per E-Mail aus.' },
    { name: 'Pipeline Cockpit', desc: 'Echtzeit-Kanban & Tabellenansicht aller Leads nach Status (New, MQL, SQL, Hot, Won, Lost).' },
  ],
};

export const PRICING = {
  title: 'Preismodell (Verbindliche Nutzerbasierte Abrechnung)',
  tiers: [
    {
      name: 'Starter',
      price: '49 €',
      period: 'pro Nutzer / Monat',
      desc: 'Für kleine Vertriebsteams von 1 bis 10 Nutzern.',
      features: [
        'Lead-Erfassung & Kontaktverwaltung',
        'Pipeline Cockpit & Kanban-Ansicht',
        'Automatische Aufgaben-Zuweisung',
        'Basis-Dashboard & DSGVO Hosting DE',
      ],
    },
    {
      name: 'Growth',
      price: '89 €',
      period: 'pro Nutzer / Monat',
      featured: true,
      desc: 'Für wachsende Vertriebsteams von 10 bis 50 Nutzern (Bestseller).',
      features: [
        'Inklusive aller Starter-Funktionen',
        'Natives KI-Lead-Scoring v1.5',
        'Automatisierte Nurturing-Sequenzen',
        'Erweitertes Reporting & Integrationen',
      ],
    },
    {
      name: 'Pro',
      price: 'Individuelles Angebot',
      period: 'Referenz 80 € / Nutzer / Monat (50+ Nutzer)',
      desc: 'Für größere Teams & Volumenkunden mit individuellen Rollen und SLA.',
      features: [
        'Inklusive aller Growth-Funktionen',
        'Erweiterte Integrationen (M365 / Workspace)',
        'Dedizierter Support & individuelle Rollen',
        'Verbindliche SLAs & Customer Success Management',
      ],
    },
  ],
};

export const PERF = {
  title: 'Produkt-Performance & Qualitätsmetriken GJ 2025',
  metrics: [
    { label: 'Plattform Uptime / Verfügbarkeit', val: '99,7 % (Ziel: 99,5 % · erreicht)' },
    { label: 'Aktivierungsrate', val: '58 % (Ziel: 70 % · verfehlt)' },
    { label: 'WAU / MAU Verhältnis', val: '59 % (Ziel: 60 % · verfehlt)' },
    { label: 'Nutzung KI-Scoring (Kernfeature)', val: '47 % (Ziel: 65 % · verfehlt)' },
    { label: 'Onboarding-Abschlussquote', val: '74 % (Ziel: 90 % · verfehlt)' },
    { label: 'Time-to-Value', val: '11 Tage (Ziel: 7 Tage · verfehlt)' },
    { label: 'Ø Support-Lösungszeit', val: '31 h (Ziel: 24 h · verfehlt)' },
    { label: 'CSAT (Kunden-Zufriedenheit)', val: '4,0 / 5,0 (Ziel: 4,2 · verfehlt)' },
    { label: 'Net Promoter Score (NPS)', val: '34 (Ziel: 40 · verfehlt)' },
  ],
};

export const ROADMAP = {
  title: 'Release-Historie & Roadmap 2026',
  releases: [
    { quarter: 'v1.2 (Feb 2025)', title: 'Import-Assistent', status: 'Released', desc: 'Import-Assistent für Excel- und Google-Listen.' },
    { quarter: 'v1.3 (Mai 2025)', title: 'KI-Scoring v1.5', status: 'Released', desc: 'Verbessertes KI-Scoring mit 71 % Trefferquote.' },
    { quarter: 'v1.4 (Aug 2025)', title: 'M365 & Workspace Integration', status: 'Released', desc: 'Direkte Anbindung an Microsoft 365 und Google Workspace.' },
    { quarter: 'v1.5 (Nov 2025)', title: 'Überfälligkeits-Dashboard', status: 'Released', desc: 'Übersichts-Cockpit für die Vertriebsleitung.' },
    { quarter: 'v2.0 (geplant Q1 2026)', title: 'Geführter Trial-Flow', status: 'In Entwicklung', desc: 'Guided Trial-Flow zur Erhöhung der Trial-to-Paid Rate auf 25 %.' },
    { quarter: 'v2.1 (geplant Q2 2026)', title: 'Zapier / Make Anbindung', status: 'Geplant', desc: 'Standard-Konnektoren für iPaas-Plattformen Zapier und Make.' },
  ],
};

export const INTEGR = {
  title: 'Architektur & DSGVO-Positionierung',
  stack: [
    { category: 'Hosting & Server', tech: 'Ausschließlich europäische Rechenzentren (Standort Frankfurt am Main)' },
    { category: 'KI-Infrastruktur', tech: 'EU-gehosteter KI-Anbieter — kein Direktzugriff auf US-Hyperscaler' },
    { category: 'Compliance', tech: 'AV-Vertrag (AVV) und Verfahrensverzeichnis als Standardbestandteil des Onboardings' },
    { category: 'Tech-Stack', tech: 'Vite + React + TypeScript Frontend, PostgreSQL Data Engine' },
  ],
};
