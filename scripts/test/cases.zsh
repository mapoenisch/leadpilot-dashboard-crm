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
