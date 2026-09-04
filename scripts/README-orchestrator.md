# Antigravity-Orchestrator — Bedienung

## Start
    cd "/Users/marcpoenisch/Projekte/LeadPilot Dashboard-CRM"
    zsh scripts/orchestrator.zsh        # Live-Log im Terminal

## Stop
- Geplant:  `touch handoff/PAUSE`  → endet sauber nach der laufenden Runde. Danach `rm handoff/PAUSE` und neu starten setzt fort.
- Sofort:   Ctrl-C.

## Stufe wählen
`scripts/orchestrator.config.zsh` → `ORCH_STAGE`:
- 1 = nur Notification, du tippst »weiter« + Enter in Antigravity.
- 2 = AppleScript tippt »weiter« selbst.
- 3 = wie 2, plus Auto-Approve der Antigravity-Popups (Task 11).

Vor Stufe 2/3 einmalig in den macOS-Einstellungen unter
Datenschutz & Sicherheit → Bedienungshilfen dem Terminal (bzw. dem
LaunchAgent-Prozess) Zugriff geben.

## ⚠️ Vor dem ersten Einsatz von Stufe 2: Discovery-Checkliste (manuell, von Marc)

**Wichtig:** `ORCH_STAGE=2` darf erst gesetzt werden, nachdem diese Checkliste
einmal live gegen ein laufendes Antigravity durchgespielt wurde. Der
automatisierte Test deckt nur ab, dass `dispatch_stage2` `osascript` mit den
richtigen Bausteinen aufruft — nicht, ob der konkrete Tastatur-Shortcut in
Antigravity tatsächlich das Chat-Eingabefeld fokussiert. Das kann nur ein
Mensch mit Bedienungshilfen-Zugriff und offenem Antigravity-Fenster prüfen.

### Discovery: Chat-Fokus-Shortcut für Stufe 2
`ORCH_AG_FOCUS_KEYSTROKE` in der Config muss Antigravitys Tastenkürzel
„Eingabefeld des Chats fokussieren" treffen. Vorgehen:

1. Antigravity öffnen, Projekt laden, in einen anderen Bereich klicken (Editor).
2. Kandidaten testen: ⌘L, ⌘I, ⌘⇧L, ⌘⇧I — welcher setzt den Cursor ins Chat-Eingabefeld?
3. Treffer in AppleScript-Schreibweise eintragen, z. B. `l using {command down}`
   oder `i using {command down, shift down}`.
4. Trockentest:
       ORCH_STAGE=2 zsh -c 'source scripts/orchestrator.config.zsh; source scripts/lib/orchestrator-lib.zsh; dispatch_stage2 0'
   Erwartung: Antigravity kommt nach vorn, „weiter" landet im Chatfeld, Enter schickt es ab.
5. Kein verlässlicher Shortcut? `brew install cliclick`, feste Fensterkoordinate
   des Eingabefelds bestimmen (`cliclick p` zeigt die Mausposition) und in
   `dispatch_stage2` die `keystroke`-Fokuszeile durch `do shell script "cliclick c:<x>,<y>"` ersetzen.

**Erst wenn** Schritt 4 zuverlässig funktioniert (»weiter« landet im Chat und
wird abgeschickt), `ORCH_STAGE=2` in der Config dauerhaft setzen und committen.
Bis dahin bleibt `ORCH_STAGE=1` (manuelle Bestätigung) der sichere Standard.

## Status: offener manueller Punkt

Die automatisierten Tests (`zsh scripts/test/run.zsh`) verifizieren, dass
`dispatch_stage2` bei Stufe 2/3 `osascript` mit einem Aufruf ausführt, der
Antigravity aktiviert und »weiter« tippt (Stub-basiert, kein echtes
Antigravity nötig). Die Discovery-Checkliste oben — den richtigen Shortcut
live zu finden und den Trockentest gegen ein echtes, geöffnetes Antigravity
laufen zu lassen — ist **noch nicht durchgeführt** und muss von Marc einmalig
manuell erledigt werden, bevor Stufe 2 im echten Betrieb aktiviert wird.

## Stufe 3 — Popups automatisch bestätigen

Zwei Wege, in dieser Reihenfolge probieren:

1. **Antigravity-Einstellung (bevorzugt):** In Antigravity nach einer Option wie
   „Auto-run commands" / „Allow all commands in this workspace" / „YOLO mode"
   suchen und für dieses Projekt aktivieren. Dann entfällt der Watcher — `ORCH_STAGE=2`
   genügt.
2. **Watcher (Fallback):** Gibt es keine solche Einstellung, `ORCH_STAGE=3` setzen.
   Der Orchestrator klickt dann während des Wartens per Bedienungshilfen-Zugriff
   selbständig „Allow"/„Run"/„Zulassen"-Buttons in Antigravity-Fenstern.
   Voraussetzung: Terminal-Prozess hat Bedienungshilfen-Zugriff (siehe Stufe 2).
   Prüfen, welche Button-Titel Antigravity real verwendet, und die Liste in
   `_approve_applescript` in `scripts/lib/orchestrator-lib.zsh` anpassen.

## Optional: als LaunchAgent (fire and forget)

    cp "com.marc.antigravity-orchestrator.plist" ~/Library/LaunchAgents/
    launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.marc.antigravity-orchestrator.plist
    launchctl kickstart -k gui/$(id -u)/com.marc.antigravity-orchestrator   # Session starten
    tail -f /tmp/antigravity-orchestrator.out.log                           # zusehen

Stoppen: `touch handoff/PAUSE` (sauber) oder
`launchctl kill TERM gui/$(id -u)/com.marc.antigravity-orchestrator`.
Vollständig entladen (z. B. vor einer Neuinstallation):
`launchctl bootout gui/$(id -u)/com.marc.antigravity-orchestrator`.
Kein KeepAlive — der Agent endet bei done/error und startet nicht neu.
