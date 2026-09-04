#!/usr/bin/env zsh
set -u
HERE="${0:A:h}"
export ORCH_TEST_TMP="$(mktemp -d)"
export ORCH_REPO="$ORCH_TEST_TMP/repo"
export ORCH_HANDOFF="$ORCH_TEST_TMP/repo/handoff"
export ORCH_POLL_SECS=1
export ORCH_TIMEOUT_SECS=3
mkdir -p "$ORCH_REPO/docs" "$ORCH_HANDOFF"
export PATH="$HERE/stubs:$PATH"
export ORCH_CODEX_BIN="$HERE/stubs/codex"  # Stub direkt ansteuern (übt den absoluten-Pfad-Zweig von call_codex)

PASS=0; FAIL=0
assert_eq() {  # got want label
  if [[ "$1" == "$2" ]]; then ((PASS++)); print -- "  ok   $3"
  else ((FAIL++)); print -- "  FAIL $3"; print -- "    got : $1"; print -- "    want: $2"; fi
}
assert_file_contains() {  # path needle label
  if [[ -f "$1" ]] && grep -qF -- "$2" "$1"; then ((PASS++)); print -- "  ok   $3"
  else ((FAIL++)); print -- "  FAIL $3 (in $1)"; fi
}

source "$HERE/../orchestrator.config.zsh"
source "$HERE/../lib/orchestrator-lib.zsh"
source "$HERE/cases.zsh"

for fn in ${(ok)functions}; do   # o = alphabetisch sortiert -> deterministische Reihenfolge
  [[ "$fn" == test_* ]] || continue
  print -- "• $fn"
  "$fn"
done

print -- "\n$PASS passed, $FAIL failed"
rm -rf "$ORCH_TEST_TMP"
[[ $FAIL -eq 0 ]]
