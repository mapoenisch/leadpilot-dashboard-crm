#!/usr/bin/env zsh
set -u
HERE="${0:A:h}"
source "${HERE}/orchestrator.config.zsh"
source "${HERE}/lib/orchestrator-lib.zsh"

mkdir -p "${ORCH_HANDOFF}"
[[ -f "${ORCH_HANDOFF}/transcript.md" ]] || : > "${ORCH_HANDOFF}/transcript.md"
[[ -f "${ORCH_HANDOFF}/outbox.md" ]] || printf 'Session-Start, noch kein Bericht.\n%s\n' "$ORCH_END_MARKER" > "${ORCH_HANDOFF}/outbox.md"

# Traps zuerst registrieren: schliesst das Fenster, in dem ein Signal zwischen
# Lock-Erwerb und Trap-Registrierung die Lock-Datei zurücklassen könnte.
# release_lock ist bereits abgesichert (entfernt nur einen Lock mit pid=$$),
# ein Aufruf vor dem Erwerb ist also ein No-op.
cleanup() { approve_watcher_stop 2>/dev/null; release_lock; }
trap 'cleanup; print -u2 -- "abgebrochen"; exit 130' INT TERM
trap 'cleanup' EXIT

# Bei belegtem Lock den EXIT-Trap abschalten: sonst würde cleanup() den
# Auto-Approve-Watcher der bereits laufenden Instanz mit abräumen.
acquire_lock || { trap - EXIT; exit 1; }
state_init

finish() {  # status exitcode [notify-titel] [notify-text]
  state_set status "$1"
  [[ -n "${3:-}" ]] && notify "$3" "${4:-}"
  release_lock
  exit "$2"
}

N=$(( $(state_get iteration) + 1 ))
while :; do
  [[ -f "${ORCH_HANDOFF}/PAUSE" ]] && finish paused 0 "Orchestrator pausiert" "PAUSE-Datei erkannt (vor Runde ${N})."

  print -- "[Runde ${N}] baue Prompt und rufe codex..."
  build_prompt >/dev/null
  if ! call_codex; then
    finish error 1 "Codex-Fehler" "codex exec ist in Runde ${N} fehlgeschlagen."
  fi
  print -- "[Runde ${N}] codex-Antwort erhalten"
  append_transcript "Codex" "$N" "${ORCH_HANDOFF}/.codex_out"

  if is_done "$(cat "${ORCH_HANDOFF}/.codex_out")"; then
    finish done 0 "LeadPilot: alle Aufträge fertig" "Codex hat in Runde ${N} das Abschlusssignal gegeben."
  fi

  print -- "[Runde ${N}] triggere Antigravity, warte auf Bericht..."
  dispatch_to_antigravity "$N"

  [[ "$ORCH_STAGE" == 3 ]] && approve_watcher_start
  local nm
  if ! nm=$(wait_for_outbox "$(state_get last_outbox_mtime)" "$N"); then
    approve_watcher_stop
    finish error 1 "Orchestrator abgebrochen" "wait_for_outbox in Runde ${N} ohne Ergebnis."
  fi
  [[ "$ORCH_STAGE" == 3 ]] && approve_watcher_stop
  print -- "[Runde ${N}] Antigravity-Bericht erhalten"
  append_transcript "Antigravity" "$N" "${ORCH_HANDOFF}/outbox.md"
  state_set last_outbox_mtime "$nm"
  state_set iteration "$N"

  if (( N >= ORCH_MAX_ITER )); then
    finish error 1 "MAX_ITER erreicht" "Nach ${N} Runden kein Abschluss — Schleife gestoppt."
  fi
  (( N += 1 ))
done
