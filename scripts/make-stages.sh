#!/usr/bin/env bash
# main dalındaki SON SÜRÜMDEN canlı kodlama aşamalarını üretir:
#   stage-0  iskelet: dashboard yok, iletişim modülü yok   ← canlı kodlama buradan başlar
#   stage-1  + dashboard
#   stage-2  + iletişim asistanı
#   final    = main (+ toplantı → iletişim zinciri)
# main'de bir şey değişirse bu script'i yeniden çalıştırmak yeterli.
set -euo pipefail
ROOT=$(git rev-parse --show-toplevel)
cd "$ROOT"
[ "$(git branch --show-current)" = "main" ] || { echo "main dalında çalıştırın"; exit 1; }
git diff --quiet && git diff --cached --quiet || { echo "Önce değişiklikleri commit'leyin"; exit 1; }

WT="$(mktemp -d)/stages"
git worktree add -q -f -B stages "$WT" main
trap 'git worktree remove --force "$WT"' EXIT
ln -s "$ROOT/app/node_modules" "$WT/app/node_modules"
cd "$WT"

check() { (cd app && npx tsc -b && npx tsc -p tsconfig.server.json) || { echo "Tip hatası: $1"; exit 1; }; }
commit() { git add -A && git commit -q -m "$1" && git tag -f "$2" >/dev/null && echo "✓ $2"; }

# stage-0
python3 scripts/strip_stage.py communication chain
git rm -q -r app/src/modules/communication app/server/modules/communication.ts
cp scripts/stage-templates/Dashboard.tsx app/src/modules/dashboard/Dashboard.tsx
check stage-0; commit "Aşama 0: iskelet (dashboard ve iletişim modülü yok)" stage-0

# stage-1
git checkout -q main -- app/src/modules/dashboard/Dashboard.tsx
python3 scripts/strip_stage.py communication chain
check stage-1; commit "Aşama 1: dashboard" stage-1

# stage-2
git checkout -q main -- app
python3 scripts/strip_stage.py chain
check stage-2; commit "Aşama 2: iletişim asistanı" stage-2

cd "$ROOT"
git tag -f final main >/dev/null && echo "✓ final"
