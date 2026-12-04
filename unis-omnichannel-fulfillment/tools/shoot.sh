#!/bin/zsh
# usage: tools/shoot.sh <slide-number> [budget-ms] [outdir]
cd "$(dirname "$0")/.."
n=$1; budget=${2:-6000}; out=${3:-/tmp/deckshots}
mkdir -p "$out"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
  --user-data-dir=/tmp/deck-chrome-profile \
  --allow-file-access-from-files \
  --window-size=1920,1080 --force-device-scale-factor=1 \
  --virtual-time-budget=$budget \
  --screenshot="$out/s$n.png" "file://$PWD/index.html#$n" >/dev/null 2>&1
echo "$out/s$n.png"
