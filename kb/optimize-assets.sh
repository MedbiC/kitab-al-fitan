#!/usr/bin/env bash
# Shrinks generated originals (assets-src/) into web-sized files under site/assets/.
#   bash kb/optimize-assets.sh
set -e
cd "$(dirname "$0")/.."
mkdir -p site/assets/sprites site/assets/cast site/assets/art
for f in assets-src/sprites/*.png; do [ -e "$f" ] || continue
  out="site/assets/sprites/$(basename "$f")"
  [ "$out" -nt "$f" ] || ffmpeg -loglevel error -y -i "$f" -vf "scale=160:-1:flags=lanczos" "$out"
done
for f in assets-src/cast/*.*; do [ -e "$f" ] || continue
  out="site/assets/cast/$(basename "${f%.*}").jpg"
  [ "$out" -nt "$f" ] || ffmpeg -loglevel error -y -i "$f" -vf "scale=480:-1:flags=lanczos" -q:v 4 "$out"
done
for f in assets-src/art/*.*; do [ -e "$f" ] || continue
  out="site/assets/art/$(basename "${f%.*}").jpg"
  [ "$out" -nt "$f" ] || ffmpeg -loglevel error -y -i "$f" -vf "scale='min(1280,iw)':-1:flags=lanczos" -q:v 4 "$out"
done
node kb/assets.js
