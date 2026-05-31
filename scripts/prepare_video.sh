#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 INPUT_VIDEO OUTPUT_MP4" >&2
  exit 2
fi

input="$1"
output="$2"
site_dir="$(cd "$(dirname "$0")/.." && pwd)"
name="$(basename "$output" .mp4)"
poster="$site_dir/assets/posters/$name.jpg"

mkdir -p "$(dirname "$output")" "$site_dir/assets/posters"

ffmpeg -y -i "$input" \
  -vf "scale='min(1920,iw)':-2" \
  -c:v libx264 -pix_fmt yuv420p -preset slow -crf 24 \
  -movflags +faststart \
  -an \
  "$output"

ffmpeg -y -loglevel error -ss 00:00:01 -i "$output" -frames:v 1 -q:v 3 "$poster"

echo "Wrote $output"
echo "Wrote $poster"
