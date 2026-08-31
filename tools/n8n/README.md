# LeadPilot n8n Baseline Generator (Offline-Fabrik)

Dieses Verzeichnis enthält die Konfiguration und Vorlagen für die n8n-Offline-Fabrik zur Erzeugung versionierter, deterministischer Baseline-Datensätze (`baseline-<version>.json`).

## Architektur-Prinzip (Entscheidung 1601–1625 / B22)

- **Offline-Ausführung**: n8n wird ausschließlich offline (z. B. lokal via Docker) zur Generierung statischer Artefakte betrieben.
- **Keine Laufzeit-Kopplung**: Die Webanwendung führt zur Laufzeit **keine** HTTP-Calls gegen n8n aus, sondern lädt gepinnte, versionierte JSON-Dateien aus `src/features/crm/data/baselines/`.
- **Deterministische PRNG**: Generierte Datensätze nutzen den Mulberry32-Algorithmus (`mulberry32.js`), um bei identischem Seed bitgleiche Ergebnisse zu garantieren.

## Docker-Start & Ausführung

```bash
docker run -it --rm -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  -v "$PWD/src/features/crm/data/baselines:/data/baselines" \
  n8nio/n8n
```

1. Workflow `generate-baseline.workflow.json` in n8n importieren.
2. Parameter (`version`, `seed`, `counts`, `periodStart`) im Trigger / Code-Node prüfen.
3. Workflow manuell ausführen.
4. Die erzeugte Datei `baseline-<version>.json` wird in `src/features/crm/data/baselines/` abgelegt.
5. Version in `src/services/data/sources/baselineFileSource.ts` registrieren.
