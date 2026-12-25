#!/usr/bin/env bash
# Build the full review pack for one built video, after scripts/lesson-qa/run.sh has captured it:
#   scripts/lesson-review/pack.sh <chapter> [part] [fromPage toPage | pageList -]  (pageList e.g. 1-3,5-8)  → /tmp/lesson-review/<tag>/ (+ the five briefs)
set -euo pipefail
cd "$(dirname "$0")/../.."
CH=${1:?chapter}; PART=${2:-1}; TAG="network-plus-${CH/./-}-p$PART"; QA="${QA_OUT:-/tmp/lesson-qa}/$TAG"; OUT="${REVIEW_OUT:-/tmp/lesson-review}/$TAG"
NODE="node --no-warnings --import ./scripts/lesson-qa/register.mjs"
PAGES=$($NODE --input-type=module -e "const {getChapter}=await import('./src/data/guides/index.js');console.log(getChapter('network-plus','${CH/-/.}').sections.length)")
FROM=${3:-1}; TO=${4:-$PAGES}
[[ -f $QA/report.txt ]] || { echo "no finished check for $TAG (still running, or never run): run scripts/lesson-qa/run.sh $CH $PART first"; exit 1; }
grep 'checked commit' "$QA/report.txt" || true
mkdir -p "$OUT"
$NODE scripts/lesson-review/transcript.mjs "${CH/-/.}" "$PART" "$OUT/transcript.txt" "$OUT/stats.txt" "$QA/stillscan.log"
$NODE scripts/lesson-review/quizpack.mjs "${CH/-/.}" "$FROM" "$TO" "$OUT"
python3 scripts/lesson-review/reviewpack.py "$QA/cap" "$OUT/transcript.txt" "$OUT/stats.txt" "$OUT"
SCENES=$($NODE --input-type=module -e "const {getLessonParts}=await import('./src/data/guides/lessons.js');console.log(getLessonParts('network-plus','${CH/-/.}')[$PART-1].scenes.map(s=>s.id).join(' '))")
TITLE=$($NODE --input-type=module -e "const {getLessonParts}=await import('./src/data/guides/lessons.js');console.log(getLessonParts('network-plus','${CH/-/.}')[$PART-1].title)")
python3 scripts/lesson-review/panel_briefs.py "$OUT" "Network+ chapter ${CH/-/.}: $TITLE" "$SCENES"
echo "pack ready: $OUT"
