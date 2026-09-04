# Testfälle. Jede Funktion test_* wird vom Runner aufgerufen.
test_config_loads() {
  assert_eq "$ORCH_MAX_ITER" "80" "MAX_ITER aus Config"
  assert_eq "$ORCH_DONE_SIGNAL" "ALLE AUFTRÄGE FERTIG" "DONE_SIGNAL aus Config"
}
test_state_init_creates_defaults() {
  rm -f "$ORCH_HANDOFF/state.json"
  state_init
  assert_eq "$(state_get iteration)" "0" "state_init: iteration=0"
  assert_eq "$(state_get status)" "running" "state_init: status=running"
  assert_eq "$(state_get last_outbox_mtime)" "0" "state_init: mtime=0"
}
test_state_init_is_idempotent() {
  rm -f "$ORCH_HANDOFF/state.json"
  state_init
  state_set status "paused"
  state_init                       # darf nicht überschreiben
  assert_eq "$(state_get status)" "paused" "state_init überschreibt nicht"
}
test_state_set_number_and_string() {
  rm -f "$ORCH_HANDOFF/state.json"; state_init
  state_set iteration 7
  state_set status "done"
  assert_eq "$(state_get iteration)" "7" "state_set Zahl"
  assert_eq "$(state_get status)" "done" "state_set String"
}
test_build_prompt_structure() {
  print -r -- "Runde 1 Verlauf" > "$ORCH_HANDOFF/transcript.md"
  print -r -- "Bericht-Text\n--- ENDE BERICHT ---" > "$ORCH_HANDOFF/outbox.md"
  local out; out="$(build_prompt)"
  assert_eq "$out" "$ORCH_HANDOFF/codex_prompt.md" "build_prompt gibt Pfad zurück"
  assert_file_contains "$out" "Du bist der Prüfer der seriellen LeadPilot-Schleife" "Prompt enthält Preamble"
  assert_file_contains "$out" "===== BISHERIGER VERLAUF =====" "Prompt hat Verlauf-Trenner"
  assert_file_contains "$out" "Runde 1 Verlauf" "Prompt enthält Transcript"
  assert_file_contains "$out" "===== NEUESTER BERICHT VON ANTIGRAVITY =====" "Prompt hat Bericht-Trenner"
  assert_file_contains "$out" "Bericht-Text" "Prompt enthält Outbox"
}
test_call_codex_returns_output() {
  print -r -- "egal" > "$ORCH_HANDOFF/codex_prompt.md"
  ORCH_STUB_CODEX_OUT="ABGENOMMEN - weiter mit Auftrag 3: Foo" \
  ORCH_STUB_CODEX_RC=0 \
    call_codex >/dev/null
  assert_file_contains "$ORCH_HANDOFF/.codex_out" "Auftrag 3: Foo" "call_codex speichert Ausgabe"
}
test_call_codex_propagates_failure() {
  print -r -- "egal" > "$ORCH_HANDOFF/codex_prompt.md"
  local rc
  ORCH_STUB_CODEX_RC=1 call_codex >/dev/null; rc=$?
  assert_eq "$rc" "1" "call_codex reicht Exit-Code 1 durch"
}
test_append_transcript_adds_block() {
  : > "$ORCH_HANDOFF/transcript.md"
  print -r -- "Codex-Text hier" > "$ORCH_HANDOFF/.codex_out"
  append_transcript "Codex" 4 "$ORCH_HANDOFF/.codex_out"
  assert_file_contains "$ORCH_HANDOFF/transcript.md" "## Runde 4 — Codex" "Transcript-Überschrift"
  assert_file_contains "$ORCH_HANDOFF/transcript.md" "Codex-Text hier" "Transcript-Inhalt"
}
test_is_done_exact_match() {
  if is_done "  ALLE AUFTRÄGE FERTIG  "; then assert_eq "ja" "ja" "is_done erkennt Signal mit Rand-Whitespace"
  else assert_eq "nein" "ja" "is_done erkennt Signal mit Rand-Whitespace"; fi
}
test_is_done_rejects_other() {
  if is_done "ABGENOMMEN - weiter mit Auftrag 5"; then assert_eq "ja" "nein" "is_done lehnt normalen Text ab"
  else assert_eq "nein" "nein" "is_done lehnt normalen Text ab"; fi
}
test_outbox_complete_detects_marker() {
  printf 'Bericht\n\n--- ENDE BERICHT ---\n' > "$ORCH_HANDOFF/outbox.md"
  if outbox_complete; then assert_eq "ja" "ja" "outbox_complete erkennt Endmarker"
  else assert_eq "nein" "ja" "outbox_complete erkennt Endmarker"; fi
}
test_outbox_complete_rejects_partial() {
  printf 'Bericht ohne Ende\n' > "$ORCH_HANDOFF/outbox.md"
  if outbox_complete; then assert_eq "ja" "nein" "outbox_complete lehnt Teil-Bericht ab"
  else assert_eq "nein" "nein" "outbox_complete lehnt Teil-Bericht ab"; fi
}
test_dispatch_stage1_writes_inbox_and_notifies() {
  local ORCH_STAGE=1
  export ORCH_STUB_OSA_LOG="$ORCH_HANDOFF/.osa.log"; : > "$ORCH_STUB_OSA_LOG"
  print -r -- "ABGENOMMEN - weiter mit Auftrag 2: Baue X" > "$ORCH_HANDOFF/.codex_out"
  dispatch_to_antigravity 2
  assert_file_contains "$ORCH_HANDOFF/inbox.md" "Auftrag 2: Baue X" "inbox.md geschrieben"
  assert_file_contains "$ORCH_STUB_OSA_LOG" "display notification" "Stufe 1 schickt Notification"
  assert_file_contains "$ORCH_STUB_OSA_LOG" "Antigravity ist dran" "Notification hat Titel"
  assert_file_contains "$ORCH_STUB_OSA_LOG" "Runde 2" "Notification hat Runde 2"
}
test_wait_for_outbox_returns_when_complete() {
  printf 'Bericht\n--- ENDE BERICHT ---\n' > "$ORCH_HANDOFF/outbox.md"
  # mtime in die Zukunft schieben, damit > last_mtime sicher gilt
  touch -t 203001010000 "$ORCH_HANDOFF/outbox.md"
  local newm
  newm="$(wait_for_outbox 0 9)"
  assert_eq "$?" "0" "wait_for_outbox: Rückgabe 0 bei fertigem Bericht"
  [[ "$newm" -gt 0 ]] && assert_eq "ja" "ja" "wait_for_outbox gibt mtime aus" \
    || assert_eq "nein" "ja" "wait_for_outbox gibt mtime aus"
}
test_wait_for_outbox_ignores_incomplete() {
  printf 'nur Anfang\n' > "$ORCH_HANDOFF/outbox.md"
  touch -t 203001010000 "$ORCH_HANDOFF/outbox.md"
  export ORCH_WAIT_MAX_LOOPS=2
  wait_for_outbox 0 9 >/dev/null
  assert_eq "$?" "2" "wait_for_outbox bricht bei dauerhaft unvollständigem Bericht ab (Testlimit)"
  unset ORCH_WAIT_MAX_LOOPS
}
test_acquire_lock_first_time() {
  rm -f "$ORCH_HANDOFF/.lock"
  acquire_lock; assert_eq "$?" "0" "acquire_lock frisch -> 0"
  assert_file_contains "$ORCH_HANDOFF/.lock" "pid=$$" "Lock enthält eigene PID"
  release_lock
  [[ -f "$ORCH_HANDOFF/.lock" ]] && assert_eq "da" "weg" "release_lock entfernt Lock" \
    || assert_eq "weg" "weg" "release_lock entfernt Lock"
}
test_acquire_lock_blocks_when_alive() {
  rm -f "$ORCH_HANDOFF/.lock"
  printf 'pid=%s\nsince=x\n' "$$" > "$ORCH_HANDOFF/.lock"   # lebende PID (wir selbst)
  acquire_lock 2>/dev/null; assert_eq "$?" "1" "acquire_lock blockiert bei lebendem Lock"
  rm -f "$ORCH_HANDOFF/.lock"
}
test_acquire_lock_overrides_stale() {
  rm -f "$ORCH_HANDOFF/.lock"
  printf 'pid=999999\nsince=x\n' > "$ORCH_HANDOFF/.lock"    # PID existiert nicht
  acquire_lock; assert_eq "$?" "0" "acquire_lock überschreibt stale Lock"
  assert_file_contains "$ORCH_HANDOFF/.lock" "pid=$$" "Lock jetzt mit eigener PID"
  release_lock
}

test_mainloop_two_rounds_then_done() {
  # frischer Bus
  rm -f "$ORCH_HANDOFF"/{state.json,inbox.md,outbox.md,transcript.md,codex_prompt.md,.codex_out,.lock}
  : > "$ORCH_HANDOFF/transcript.md"
  printf 'Session-Start.\n--- ENDE BERICHT ---\n' > "$ORCH_HANDOFF/outbox.md"
  export ORCH_STAGE=1
  export ORCH_STUB_OSA_LOG="$ORCH_HANDOFF/.osa.log"; : > "$ORCH_STUB_OSA_LOG"

  # Codex: Runde 1 -> Abnahme+nächster Auftrag; Runde 2 -> Fertig-Signal.
  # Wir steuern das über eine Zählerdatei im Stub.
  export ORCH_STUB_CODEX_SCRIPT="$ORCH_HANDOFF/.codex_script"
  cat > "$ORCH_STUB_CODEX_SCRIPT" <<'SCRIPT'
1|ABGENOMMEN - weiter mit Auftrag 2: mach weiter
2|ALLE AUFTRÄGE FERTIG
SCRIPT

  # Antigravity-Simulator läuft parallel: nach jeder inbox.md-Änderung neuen Bericht schreiben.
  ( for i in 1 2; do
      while [[ ! -f "$ORCH_HANDOFF/.round_$i" ]]; do sleep 0.3; done
      sleep 0.5
      printf 'Runde %s erledigt (sim).\n--- ENDE BERICHT ---\n' "$i" > "$ORCH_HANDOFF/outbox.md"
      touch "$ORCH_HANDOFF/outbox.md"
    done ) &
  local simpid=$!

  # $HERE (nicht ${0:A:h}) — in einer per source() geladenen Funktion setzt
  # zsh's FUNCTION_ARGZERO $0 auf den Funktionsnamen, nicht auf cases.zsh.
  ORCH_POLL_SECS=1 ORCH_MAX_ITER=10 \
    zsh "$HERE/../orchestrator.zsh"
  local rc=$?
  kill "$simpid" 2>/dev/null

  assert_eq "$rc" "0" "Hauptschleife endet mit 0"
  assert_eq "$(state_get status)" "done" "Status am Ende: done"
  assert_file_contains "$ORCH_HANDOFF/transcript.md" "## Runde 1 — Codex" "Transcript Runde 1 Codex"
  assert_file_contains "$ORCH_HANDOFF/transcript.md" "## Runde 1 — Antigravity" "Transcript Runde 1 Antigravity"
  assert_file_contains "$ORCH_HANDOFF/transcript.md" "## Runde 2 — Codex" "Transcript Runde 2 Codex"
}

test_dispatch_stage2_invokes_osascript_with_keystroke() {
  export ORCH_STAGE=2
  export ORCH_STUB_OSA_LOG="$ORCH_HANDOFF/.osa2.log"; : > "$ORCH_STUB_OSA_LOG"
  print -r -- "irgendein Auftrag" > "$ORCH_HANDOFF/.codex_out"
  dispatch_to_antigravity 5
  assert_file_contains "$ORCH_STUB_OSA_LOG" "Antigravity" "Stufe 2: AppleScript spricht Antigravity an"
  assert_file_contains "$ORCH_STUB_OSA_LOG" "weiter" "Stufe 2: AppleScript tippt »weiter«"
}
