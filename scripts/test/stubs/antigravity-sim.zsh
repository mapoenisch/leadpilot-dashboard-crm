#!/usr/bin/env zsh
# Simuliert Antigravity: wartet kurz, schreibt dann einen fertigen Bericht nach outbox.md.
# Aufruf: antigravity-sim.zsh <handoff-dir> <sekunden-verzoegerung>
sleep "${2:-1}"
printf 'Auftrag erledigt (simuliert).\n--- ENDE BERICHT ---\n' > "$1/outbox.md"
touch "$1/outbox.md"
