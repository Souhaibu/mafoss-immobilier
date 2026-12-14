#!/usr/bin/env bash
# Découpe une vidéo en séquence d'images WebP pour l'accueil cinématique (dist/assets/cinema/<nom>/).
# Usage : scripts/cinema-frames.sh <video.mp4> <nom> [images=96] [cadrage mobile 0..1=0.5]
# d/ : bureau, 1280 px de large ; m/ : mobile, recadrage vertical 9:16 de 540 × 960.
set -euo pipefail
src=$1 name=$2 count=${3:-96} focus=${4:-0.5}
out="$(dirname "$0")/../dist/assets/cinema/$name"
rm -rf "$out" && mkdir -p "$out/d" "$out/m"
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")
fps=$(awk -v n="$count" -v d="$dur" 'BEGIN{printf "%.5f", n/d}')
common="fps=$fps,trim=end_frame=$count,setpts=PTS-STARTPTS"
ffmpeg -hide_banner -loglevel error -y -i "$src" -vf "$common,scale=1280:-2:flags=lanczos" \
  -c:v libwebp -quality 62 -compression_level 6 -frames:v "$count" "$out/d/%03d.webp"
ffmpeg -hide_banner -loglevel error -y -i "$src" -vf "$common,crop=ih*9/16:ih:(iw-ih*9/16)*$focus:0,scale=540:960:flags=lanczos" \
  -c:v libwebp -quality 58 -compression_level 6 -frames:v "$count" "$out/m/%03d.webp"
echo "$name : $(ls "$out/d" | wc -l) images bureau, $(ls "$out/m" | wc -l) mobile, $(du -sh "$out" | cut -f1)"
