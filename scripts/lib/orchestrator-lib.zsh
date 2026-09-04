# Funktionsbibliothek des Antigravity-Orchestrators. Nur Definitionen, kein Top-Level-Code.

_state_file() { print -r -- "${ORCH_HANDOFF}/state.json" }

state_init() {
  local f; f="$(_state_file)"
  [[ -f "$f" ]] && return 0
  mkdir -p "${ORCH_HANDOFF}"
  local now; now="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  /usr/bin/jq -n --arg now "$now" \
    '{iteration:0, status:"running", last_outbox_mtime:0, started_at:$now, updated_at:$now}' \
    > "$f"
}

state_get() {  # key
  /usr/bin/jq -r --arg k "$1" '.[$k]' "$(_state_file)"
}

state_set() {  # key value
  local f tmp now; f="$(_state_file)"; tmp="${f}.tmp"; now="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  if [[ "$2" == <-> ]]; then          # reine Ganzzahl -> JSON-Number
    /usr/bin/jq --arg k "$1" --argjson v "$2" --arg now "$now" \
      '.[$k]=$v | .updated_at=$now' "$f" > "$tmp" || { rm -f "$tmp"; return 1; }
  else
    /usr/bin/jq --arg k "$1" --arg v "$2" --arg now "$now" \
      '.[$k]=$v | .updated_at=$now' "$f" > "$tmp" || { rm -f "$tmp"; return 1; }
  fi
  mv "$tmp" "$f"
}

build_prompt() {
  local out="${ORCH_HANDOFF}/codex_prompt.md"
  {
    print -r -- "$ORCH_PREAMBLE"
    print -r -- ""
    print -r -- "===== BISHERIGER VERLAUF ====="
    cat "${ORCH_HANDOFF}/transcript.md"
    print -r -- ""
    print -r -- "===== NEUESTER BERICHT VON ANTIGRAVITY ====="
    cat "${ORCH_HANDOFF}/outbox.md"
  } > "$out"
  print -r -- "$out"
}

call_codex() {
  local bin rc
  if [[ -x "$ORCH_CODEX_BIN" ]]; then bin="$ORCH_CODEX_BIN"; else bin="codex"; fi
  : > "${ORCH_HANDOFF}/.codex_out"
  "$bin" "${ORCH_CODEX_ARGS[@]}" < "${ORCH_HANDOFF}/codex_prompt.md"
  rc=$?
  [[ $rc -eq 0 && -s "${ORCH_HANDOFF}/.codex_out" ]]
}

append_transcript() {  # rolle runde pfad
  {
    print -r -- ""
    print -r -- "## Runde $2 — $1"
    print -r -- ""
    cat "$3"
  } >> "${ORCH_HANDOFF}/transcript.md"
}

is_done() {  # text
  setopt localoptions extendedglob
  local t="${1##[[:space:]]#}"; t="${t%%[[:space:]]#}"
  [[ "$t" == "$ORCH_DONE_SIGNAL" ]]
}

outbox_complete() {
  local last
  last="$(grep -v '^[[:space:]]*$' "${ORCH_HANDOFF}/outbox.md" 2>/dev/null | tail -n 1)"
  [[ "$last" == "$ORCH_END_MARKER" ]]
}

write_inbox() {  # pfad
  cat "$1" > "${ORCH_HANDOFF}/inbox.md"
}

notify() {  # titel text
  local t="${1//\"/}" m="${2//\"/}"
  osascript -e "display notification \"${m}\" with title \"${t}\" sound name \"Ping\"" >/dev/null 2>&1 || true
}

dispatch_to_antigravity() {  # runde
  local runde="$1"
  write_inbox "${ORCH_HANDOFF}/.codex_out"
  pbcopy < "${ORCH_HANDOFF}/inbox.md" 2>/dev/null || true
  case "$ORCH_STAGE" in
    1) notify "Antigravity ist dran" "Runde ${runde}: in Antigravity »weiter« + Enter" ;;
    2|3) dispatch_stage2 "$runde" ;;
  esac
  return 0
}

file_mtime() {  # pfad
  [[ -f "$1" ]] && stat -f %m "$1" || print -- 0
}

wait_for_outbox() {  # last_mtime runde
  local last="$1" runde="$2"
  local waited=0 warned=0 loops=0
  local max_loops="${ORCH_WAIT_MAX_LOOPS:-100000}"
  while (( loops < max_loops )); do
    local m; m="$(file_mtime "${ORCH_HANDOFF}/outbox.md")"
    if (( m > last )) && outbox_complete; then
      print -- "$m"
      return 0
    fi
    if (( warned == 0 && waited >= ORCH_TIMEOUT_SECS )); then
      notify "Runde ${runde} hängt" "Antigravity hat seit ${ORCH_TIMEOUT_SECS}s nicht geliefert."
      warned=1
    fi
    sleep "$ORCH_POLL_SECS"
    (( waited += ORCH_POLL_SECS ))
    (( loops += 1 ))
  done
  return 2
}

acquire_lock() {
  local f="${ORCH_HANDOFF}/.lock"
  if [[ -f "$f" ]]; then
    local oldpid; oldpid="$(sed -n 's/^pid=//p' "$f")"
    if [[ -n "$oldpid" ]] && kill -0 "$oldpid" 2>/dev/null; then
      print -u2 -- "Orchestrator läuft bereits (pid=$oldpid). Abbruch."
      return 1
    fi
  fi
  printf 'pid=%s\nsince=%s\n' "$$" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > "$f"
  return 0
}

release_lock() {
  local f="${ORCH_HANDOFF}/.lock"
  [[ -f "$f" ]] || return 0
  [[ "$(sed -n 's/^pid=//p' "$f")" == "$$" ]] && rm -f "$f"
}

dispatch_stage2() {  # runde
  local runde="$1"
  osascript \
    -e 'tell application "Antigravity" to activate' \
    -e 'delay 0.4' \
    -e "tell application \"System Events\" to keystroke ${ORCH_AG_FOCUS_KEYSTROKE}" \
    -e 'delay 0.2' \
    -e 'tell application "System Events" to keystroke "weiter"' \
    -e 'tell application "System Events" to key code 36' \
    >/dev/null 2>&1
  if [[ $? -ne 0 ]]; then
    notify "Antigravity-Trigger fehlgeschlagen" "Runde ${runde}: bitte »weiter« von Hand senden."
    return 1
  fi
  return 0
}

_approve_applescript() {
  cat <<'OSA'
tell application "System Events"
  repeat with p in (every process whose name is "Antigravity")
    repeat with w in (every window of p)
      repeat with b in (every button of w)
        try
          if (title of b) is in {"Allow", "Run", "Zulassen", "Ausführen", "Accept"} then
            click b
          end if
        end try
      end repeat
    end repeat
  end repeat
end tell
OSA
}

approve_watcher_start() {
  local script; script="$(_approve_applescript)"
  ( while :; do
      osascript -e "$script" >/dev/null 2>&1 || true
      sleep "${ORCH_POLL_SECS:-2}"
    done ) &
  print -- "$!" > "${ORCH_HANDOFF}/.approve.pid"
}

approve_watcher_stop() {
  local f="${ORCH_HANDOFF}/.approve.pid"
  [[ -f "$f" ]] || return 0
  local pid; pid="$(cat "$f")"
  pkill -P "$pid" 2>/dev/null || true
  kill "$pid" 2>/dev/null || true
  rm -f "$f"
}
