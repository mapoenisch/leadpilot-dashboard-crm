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
