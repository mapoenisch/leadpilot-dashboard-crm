# Tunables für den Antigravity-Orchestrator. Wird von lib + entrypoint gesourced.
# Per Umgebungsvariable überschreibbar (Tests nutzen das).

: "${ORCH_REPO:=/Users/marcpoenisch/Projekte/LeadPilot Dashboard-CRM}"
: "${ORCH_HANDOFF:=${ORCH_REPO}/handoff}"
: "${ORCH_STAGE:=1}"                     # 1 = Notification, 2 = AppleScript-Trigger, 3 = + Auto-Approve
: "${ORCH_MAX_ITER:=80}"
: "${ORCH_POLL_SECS:=5}"
: "${ORCH_TIMEOUT_SECS:=1800}"          # 30 min: einmalige "hängt"-Notification, danach weiter pollen
: "${ORCH_CODEX_BIN:=${HOME}/.local/bin/codex}"
: "${ORCH_END_MARKER:=--- ENDE BERICHT ---}"
: "${ORCH_DONE_SIGNAL:=ALLE AUFTRÄGE FERTIG}"
: "${ORCH_AG_FOCUS_KEYSTROKE:=\"l\" using {command down}}"  # Stufe 2: Kandidat, in Discovery bestätigen

# codex-exec-Argumente als Array (Pfad mit Leerzeichen -> Array, nicht String)
# -o/--output-last-message schreibt NUR die finale Antwort in die Datei; stdout bleibt das
# rauschende Event-Log der CLI und darf niemals als Antwort weiterverwendet werden.
ORCH_CODEX_ARGS=(exec --cd "${ORCH_REPO}" --approve-for-me -o "${ORCH_HANDOFF}/.codex_out" --color never -)  # --approve-for-me => nicht-interaktiv + workspace-write-Sandbox (codex-cli 0.149.1; --ask-for-approval existiert im exec-Subcommand nicht mehr)

# Preamble, die jedem Codex-Prompt vorangestellt wird.
read -r -d '' ORCH_PREAMBLE <<'PREAMBLE'
Du bist der Prüfer der seriellen LeadPilot-Schleife (siehe AGENTS.md, Abschnitt "Ablauf").
Die Aufträge stehen in docs/superpowers/plans/2026-09-03-facelift-antigravity-auftraege.md (Auftrag 1-12).
Unten folgt der bisherige Verlauf, danach der neueste Bericht von Antigravity (dem ausführenden Builder).

Deine Aufgabe: Antigravitys letztes Ergebnis prüfen. Fahre die Gates
(npm run verify, TypeScript-Check, Screenshot-Diffs soweit möglich, Schutzbereichs-Diff für src/simulation/).

Antworte mit GENAU EINEM von beidem:
- Korrekturen: konkrete, umsetzbare Änderungswünsche an Antigravitys letztem Ergebnis (nummeriert, mit Datei-/Stellenbezug).
- Abnahme + nächster Auftrag: "ABGENOMMEN - weiter mit Auftrag N: <knappe Beschreibung des nächsten Auftrags für Antigravity>".

Ist der letzte Auftrag (12) abgenommen, antworte ausschliesslich mit dem Wortlaut: ALLE AUFTRÄGE FERTIG

Trage deinen Befund pro Runde zusätzlich in docs/BUILD_LOG.md ein, wie in AGENTS.md ("Ledger") vorgesehen.

Adressiere alle Ausgaben an Antigravity. Keine Meta-Kommentare an mich, keine Rückfragen - triff die Entscheidung.
PREAMBLE
