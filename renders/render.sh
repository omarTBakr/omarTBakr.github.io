#!/bin/bash
# ./render.sh SCENE [SAMPLES] [WIDTH]   e.g. ./render.sh notebookllm 400 1920
# Renders a project picture with Blender into renders/out/SCENE.png
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p out
scene=$1; samples=${2:-256}; width=${3:-1440}
case $scene in
  notebookllm) args=("$samples" "$width" -14 10) ;;   # last two: camera angle
  legal)       args=("$samples" 14 8 "$width") ;;
  *)           args=("$samples" "$width") ;;
esac
"${BLENDER:-blender}" -b --factory-startup -P "$scene.py" -- "$PWD/out/$scene.png" "${args[@]}" > "out/$scene.log" 2>&1
test -s "out/$scene.png" && echo "out/$scene.png"
