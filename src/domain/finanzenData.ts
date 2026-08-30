export const GUV = {
  headers: ['Position (€)', 'FY 2024', 'FY 2025', 'Plan 2026'],
  rows: [
    ['Abo-Umsatz (wiederkehrend)', '149.000 €', '307.600 €', '620.000 €'],
    ['Onboarding & Setup Erlöse', '12.000 €', '23.000 €', '35.000 €'],
    ['Sonstige Erlöse', '3.000 €', '5.400 €', '8.000 €'],
    ['Umsatzerlöse (Gesamtumsatz)', '164.000 €', '336.000 €', '663.000 €'],
    ['Umsatzkosten (Hosting, Support, Payment)', '−64.000 €', '−121.000 €', '−192.000 €'],
    ['Bruttogewinn', '100.000 €', '215.000 €', '471.000 €'],
    ['Sales & Marketing', '−141.000 €', '−209.000 €', '−260.000 €'],
    ['Forschung & Entwicklung', '−164.000 €', '−208.000 €', '−240.000 €'],
    ['General & Administrative', '−83.000 €', '−107.000 €', '−120.000 €'],
    ['EBITDA', '−288.000 €', '−309.000 €', '−149.000 €'],
    ['Abschreibungen (AfA)', '−14.000 €', '−18.000 €', '−22.000 €'],
    ['EBIT', '−302.000 €', '−327.000 €', '−171.000 €'],
    ['Finanzergebnis', '−4.000 €', '−5.500 €', '−5.000 €'],
    ['Ergebnis vor Steuern (EBT)', '−306.000 €', '−332.500 €', '−176.000 €'],
    ['Sonstige Steuern', '−1.000 €', '−1.500 €', '−2.000 €'],
    ['Jahresfehlbetrag', '−307.000 €', '−334.000 €', '−178.000 €'],
  ],
};

export const BILANZ = {
  aktiva: [
    ['A. Anlagevermögen (Lizenzen, Sachanlagen)', '60.000 €'],
    ['  I. Immaterielle Vermögensgegenstände', '22.000 €'],
    ['  II. Sachanlagen (Hardware, BGA)', '38.000 €'],
    ['B. Umlaufvermögen', '411.000 €'],
    ['  I. Forderungen aus Lieferungen & Leistungen', '34.000 €'],
    ['  II. Sonstige Vermögensgegenstände (USt, Kaution 8,5k€)', '14.000 €'],
    ['  III. Kassenbestand & Bankguthaben', '363.000 €'],
    ['C. Rechnungsabgrenzungsposten (RAP)', '8.000 €'],
    ['Gesamtaktiva (Bilanzsumme)', '479.000 €'],
  ],
  passiva: [
    ['A. Eigenkapital', '344.000 €'],
    ['  I. Gezeichnetes Stammkapital', '31.250 €'],
    ['  II. Kapitalrücklage', '1.193.750 €'],
    ['  III. Verlustvortrag', '−547.000 €'],
    ['  IV. Jahresfehlbetrag 2025', '−334.000 €'],
    ['B. Rückstellungen (Urlaub, Abschluss)', '30.000 €'],
    ['C. Verbindlichkeiten', '67.000 €'],
    ['  SAB-Innovationsdarlehen', '18.000 €'],
    ['  Aus Lieferungen & Leistungen', '21.000 €'],
    ['  Sonstige (Steuern, Sozialvers.)', '28.000 €'],
    ['D. Rechnungsabgrenzungsposten (Vorauszahlungen)', '38.000 €'],
    ['Gesamtpassiva (Bilanzsumme)', '479.000 €'],
  ],
};

export const UNIT = {
  title: 'Unit Economics & SaaS-Kernmetriken 2025',
  metrics: [
    { label: 'Marketing-CAC', val: '862 €' },
    { label: 'Fully-Loaded CAC', val: '4.447 €' },
    { label: 'Deckungsbeitrag je Kunde/Monat', val: '333 €' },
    { label: 'LTV (Lifetime Value)', val: '11.893 €' },
    { label: 'LTV / CAC Ratio', val: '2,7 : 1 (Ziel: ≥ 3,0 : 1)' },
    { label: 'CAC-Payback (Fully Loaded)', val: '13 Monate' },
    { label: 'Bruttomarge', val: '64,0 %' },
    { label: 'Net Retention Rate (NRR)', val: '101 %' },
    { label: 'Gross Retention Rate (GRR)', val: '88 %' },
  ],
};

export const BUDGET = {
  title: 'Kostenstruktur nach Kostenart GJ 2025',
  allocations: [
    { area: 'Personalaufwand gesamt (Ø 9 FTE, Ø 54.400 €/FTE)', budget: '490.000 €', share: '76 %' },
    { area: 'Hosting, KI-API, Zahlungsabwicklung', budget: '39.000 €', share: '6 %' },
    { area: 'Marketing-Media-Spend', budget: '40.500 €', share: '6 %' },
    { area: 'Miete (Augustusplatz 9), Recht, StB, Vers.', budget: '52.000 €', share: '8 %' },
    { area: 'Software, Tools, Lizenzen', budget: '23.500 €', share: '4 %' },
  ],
};
