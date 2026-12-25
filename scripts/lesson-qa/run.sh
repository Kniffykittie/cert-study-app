#!/usr/bin/env bash
# One command for every automated video check. From the repo root:
#   scripts/lesson-qa/run.sh <chapter> [part] [--no-build] [--only static|capture|marks|still] [--accept] [--draft]
# --draft = before recording: missing recordings are warnings and every timing is the player's estimate (2.6 words/s),
# so the visuals can be captured, linted and fixed before any narration is recorded.
#   e.g. scripts/lesson-qa/run.sh 1.3        scripts/lesson-qa/run.sh 1.1 2 --no-build
# Runs: static checks + eslint on the lesson code → (build with the mock Supabase) → fresh `next start` on :3123 → capture lint + mark audit +
# stillness scan in parallel → one report (PASS/FAIL) in $QA_OUT/<tag>/report.txt (default /tmp/lesson-qa).
# Network+ only for now (CERT env to override). Needs the preinstalled Playwright + Chromium.
set -uo pipefail
# bash reads a script as it runs, so editing run.sh mid-run breaks the running check: run from a private copy
if [[ -z ${QA_RUN_COPY:-} ]]; then c=$(mktemp /tmp/lesson-qa-run.XXXXXX.sh); cp "$0" "$c"; QA_RUN_COPY=1 QA_REPO="$(cd "$(dirname "$0")/../.." && pwd)" exec bash "$c" "$@"; fi
cd "${QA_REPO:-$(dirname "$0")/../..}"
CERT=${CERT:-network-plus}; CH=${1:?chapter, e.g. 1.3}; shift
PART=1; if [[ ${1:-} =~ ^[0-9]+$ ]]; then PART=$1; shift; fi
BUILD=1; ONLY=""; ACCEPT=""; DRAFT=""
while [[ $# -gt 0 ]]; do case $1 in --no-build) BUILD=0;; --only) ONLY=$2; shift;; --accept) ACCEPT=--accept;; --draft) DRAFT=--draft;; esac; shift; done
QA=scripts/lesson-qa; NODE="node --no-warnings --import ./$QA/register.mjs"
TAG="$CERT-${CH/./-}-p$PART"; OUT="${QA_OUT:-/tmp/lesson-qa}/$TAG"; mkdir -p "$OUT"
# an old report must never be read as this run's result: it goes first, and the new one names the commit it checked
rm -f "$OUT/report.txt"; COMMIT="$(git rev-parse --short HEAD)$(git diff --quiet HEAD || echo +edits)"; echo "== checking $TAG at $COMMIT"
echo "== static checks"; $NODE $QA/static.mjs "$CERT" "$CH" "$PART" $DRAFT | tee "$OUT/static.log" | grep -v '^warn'
grep -q '^PASS' "$OUT/static.log" || { echo "static checks failed: fix these first (no point capturing)"; exit 1; }
echo "== lint (lesson player + animations)"
npx eslint --cache --cache-strategy content --cache-location "${QA_OUT:-/tmp/lesson-qa}/.eslintcache" --concurrency 4 src/components/guide/LessonAnims.js src/components/guide/lessonAnims src/components/guide/LessonPlayer.js src/components/guide/LessonVisuals.js src/data/guides/lessons.js > "$OUT/lint.log" 2>&1 || { cat "$OUT/lint.log"; echo "lint failed"; exit 1; }
echo "== text cut off at a beat's end"; $NODE scripts/lesson-build/cuts.mjs "$CH" "$PART" 2>/dev/null | tee "$OUT/cuts.log"
[[ $ONLY == static ]] && exit 0
$NODE $QA/prep.mjs "$CERT" "$CH" "$PART" "$OUT" || exit 1
URL=$(node -e "console.log(require('$OUT/meta.json').url)")
pgrep -f "lesson-qa/browser/mock.js" >/dev/null || (nohup node $QA/browser/mock.js > "$OUT/mock.log" 2>&1 &)
ENVV="NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 NEXT_PUBLIC_SUPABASE_ANON_KEY=anon-key NEXT_PUBLIC_DRAFT_LESSONS=1"
if [[ $BUILD == 1 ]]; then
  echo "== build"; pkill -f next-server; sleep 1
  env $ENVV npx next build > "$OUT/build.log" 2>&1 || { tail -30 "$OUT/build.log"; echo "build failed"; exit 1; }
fi
# the server process is named next-server: a leftover one keeps serving an old build (static chunks 500), so always replace it
if [[ $BUILD == 1 ]] || ! curl -s -o /dev/null localhost:3123/login; then
  pkill -f next-server; sleep 1
  (env $ENVV nohup npx next start -p 3123 > "$OUT/server.log" 2>&1 &)
  for i in $(seq 1 60); do curl -s -o /dev/null -w '%{http_code}' localhost:3123/login | grep -q 200 && break; sleep 1; done
fi
B=$QA/browser; echo "== browser checks ($URL)"
[[ -z $ONLY || $ONLY == capture ]] && (node $B/capture.js "$OUT/cap" "$OUT/sched.json" "$URL" > "$OUT/capture.log" 2>&1; cp "$OUT/cap/lints.json" "$OUT/lints.json" 2>/dev/null) &
[[ -z $ONLY || $ONLY == marks ]] && node $B/markaudit.js "$OUT/marks.json" "$OUT/sched.json" "$URL" "$OUT/markaudit.json" > "$OUT/markaudit.log" 2>&1 &
[[ -z $ONLY || $ONLY == still ]] && node $B/stillscan.js "$URL" > "$OUT/stillscan.log" 2>&1 &
wait
[[ -f $OUT/lints.json ]] || echo '[]' > "$OUT/lints.json"
echo "== report"; QA_COMMIT=$COMMIT node $QA/report.mjs "$OUT" $ACCEPT
