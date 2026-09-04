# Testfälle. Jede Funktion test_* wird vom Runner aufgerufen.
test_config_loads() {
  assert_eq "$ORCH_MAX_ITER" "80" "MAX_ITER aus Config"
  assert_eq "$ORCH_DONE_SIGNAL" "ALLE AUFTRÄGE FERTIG" "DONE_SIGNAL aus Config"
}
