#!/usr/bin/env bash
# Troca as telas de public/vitrine pelas últimas que o robô guardou na branch "vitrine".
# Rode antes de publicar: assim a primeira imagem que o visitante vê já é a atual.
set -euo pipefail
cd "$(dirname "$0")/.."
git fetch --quiet --depth=1 origin vitrine
nova="$(mktemp -d)"
trap 'rm -rf "$nova"' EXIT
git archive FETCH_HEAD | tar -x -C "$nova"
test -s "$nova/manifest.json" # sem manifesto, não mexe em nada
find public/vitrine -maxdepth 1 -type f -delete
cp "$nova"/* public/vitrine/
echo "Telas atualizadas: $(grep -m1 verificadoEm public/vitrine/manifest.json)"
