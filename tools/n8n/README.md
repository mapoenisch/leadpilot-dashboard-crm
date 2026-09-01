# LeadPilot n8n Baseline Generators (Offline-Fabriken)

Dieses Verzeichnis enthält die Konfiguration und Vorlagen für die n8n-Offline-Fabriken zur Erzeugung versionierter, deterministischer Baseline-Datensätze (`baseline-<version>.json` und `baseline-hubspot-<datum>.json`).

## Architektur-Prinzip (Entscheidung 1601–1625 / B22 / AUFTRAG 020)

- **Offline-Ausführung**: n8n wird ausschließlich offline (lokal via Docker / `http://localhost:5678`) betrieben.
- **Keine Laufzeit-Kopplung**: Die Webanwendung führt zur Laufzeit **keine** HTTP-Calls gegen n8n oder externe APIs (wie HubSpot) aus, sondern lädt gepinnte, versionierte JSON-Dateien aus `src/features/crm/data/baselines/`.
- **Kein Secret im Repo**: API-Keys und Tokens (z. B. HubSpot Service-Key) leben ausschließlich in n8n-Credentials (`Header Auth`), niemals im Git-Repository oder im Frontend-Bundle.

---

## 1. Simulierter Baseline-Generator (`generate-baseline.workflow.json`)

- **Deterministische PRNG**: Generierte Datensätze nutzen den Mulberry32-Algorithmus (`mulberry32.js`), um bei identischem Seed bitgleiche Ergebnisse zu garantieren.
- Workflow `generate-baseline.workflow.json` in n8n importieren, manuell ausführen, Ausgabe-Datei nach `src/features/crm/data/baselines/baseline-<version>.json` übernehmen.

---

## 2. HubSpot Baseline-Pull (`generate-baseline-hubspot.workflow.json`)

### A. Credential in n8n anlegen (`http://localhost:5678`)
- **Credential-Typ:** *Generic Credential Type* → *Header Auth* (`httpHeaderAuth`)
- **Credential Name:** `HubSpot Service Key – LeadPilot`
- **Header Name:** `Authorization`
- **Header Value:** `Bearer <hubspot_service_key>`

### B. Erforderliche Scopes
- `crm.objects.companies.read`
- `crm.objects.contacts.read`
- `crm.objects.deals.read`
- Optional: `crm.schemas.deals.read`, `crm.objects.owners.read`

### C. Feldmapping HubSpot → LeadPilot (`src/types/crm.ts`)

| Ziel-Entität (`src/types/crm.ts`) | LeadPilot-Feld | HubSpot Property | Bemerkung |
|---|---|---|---|
| **Company** | `id` | `hs_object_id` / `id` | Eindeutige ID |
| | `name` | `properties.name` | Pflichtfeld |
| | `domain` | `properties.domain` | Optional |
| | `industry` | `properties.industry` | Fallback 'Allgemein' |
| | `city` | `properties.city` | Fallback 'Unbekannt' |
| | `postalCode` | `properties.zip` | Optional |
| | `employeeCount` | `properties.numberofemployees` | Fallback 1 |
| | `createdAt` | `properties.createdate` | ISO-Datum |
| **Contact** | `id` | `hs_object_id` / `id` | Eindeutige ID |
| | `companyId` | `associatedcompanyid` / Assoziation | FK auf `Company.id` (Dangling verworfen) |
| | `email` | `properties.email` | Fallback `contact-<id>@leadpilot.internal` |
| | `firstName` | `properties.firstname` | Optional |
| | `lastName` | `properties.lastname` | Optional |
| | `jobTitle` | `properties.jobtitle` | Optional |
| | `name` | `${firstname} ${lastname}` | Berechnet |
| **ImportedFunnelDeal** | `id` | `hs_object_id` / `id` | Eindeutige ID |
| | `companyId` | Assoziation `companies` | Optionaler FK |
| | `dealName` | `properties.dealname` | Fallback `Deal <id>` |
| | `stage` | `STAGE_MAP[dealstage]` | Siehe `hubspot-stage-map.json` |
| | `amount` | `properties.amount` | Numerischer Wert (€) |
| | `closeDate` | `properties.closedate` | YYYY-MM-DD |
| | `pipeline` | `properties.pipeline` | Pipeline-Identifier |

### D. Stage-Mapping (`tools/n8n/hubspot-stage-map.json`)

```json
{
  "appointmentscheduled": "LEAD",
  "qualifiedtobuy": "QUALIFIED_LEAD",
  "presentationscheduled": "PITCH_DEMO",
  "decisionmakerboughtin": "PROPOSAL",
  "contractsent": "CLOSING",
  "closedwon": "WON",
  "closedlost": "LOST"
}
```

### E. Durchführung & Übernahme
1. Workflow `tools/n8n/generate-baseline-hubspot.workflow.json` in n8n importieren.
2. Credential `HubSpot Service Key – LeadPilot` zuweisen.
3. Workflow ausführen (`Test workflow`).
4. Output-Envelope validieren und als `src/features/crm/data/baselines/baseline-hubspot-<datum>.json` speichern.
5. In `src/services/data/sources/hubSpotBaselineSource.ts` in der `FILES`-Map registrieren.

