#!/bin/sh
# Portadas riso: SVG (riso2.js) -> PNG (navegador headless 1600x900) -> JPG q82 en src/assets/img/posts.
# Uso: sh tools/portadas/render.sh [slug ...]   (sin slugs = todas)
# Windows (Git Bash): Edge. Linux (GitHub Actions): google-chrome; EDGE y PY se pueden cambiar por variable.
# Si Edge ya está abierto, el comando vuelve antes de escribir la captura: por eso el perfil propio y la espera al PNG.
set -e
D=$(cd "$(dirname "$0")" && pwd); R="$D/../.."; T=$(mktemp -d)
if command -v cygpath >/dev/null 2>&1; then W() { cygpath -w "$1"; }; M() { cygpath -m "$1"; }; else W() { echo "$1"; }; M() { echo "${1#/}"; }; fi
if [ -z "$EDGE" ]; then if command -v google-chrome >/dev/null 2>&1; then EDGE=google-chrome; else EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; fi; fi
PY="${PY:-python}"
node "$D/riso2.js" "$(W "$T")" "$@"
for f in "$T"/*.svg; do
  b=$(basename "$f" .svg)
  "$EDGE" --headless=new --disable-gpu --no-sandbox --hide-scrollbars --user-data-dir="$(W "$T/edge")" --force-device-scale-factor=1 --window-size=1600,900 --screenshot="$(W "$T/$b.png")" "file:///$(M "$f")" >/dev/null 2>&1
  n=0; while [ ! -s "$T/$b.png" ] && [ $n -lt 30 ]; do sleep 1; n=$((n+1)); done
  [ -s "$T/$b.png" ] || { echo "El navegador no generó $b.png" >&2; exit 1; }
  "$PY" -I -c "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],'JPEG',quality=82,optimize=True,progressive=True)" "$(W "$T/$b.png")" "$(W "$R/src/assets/img/posts/$b.jpg")"
  echo "$b"
done
rm -rf "$T"
