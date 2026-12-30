#!/usr/bin/env bash
# Atualiza as capturas e publica na branch "vitrine". Usado pelo GitHub Actions.
# A branch é só do robô e guarda apenas a versão atual, para o repositório não crescer sem fim.
set -euo pipefail
repo="${GITHUB_REPOSITORY:-ABauerlab/bauerlab-solutions-hub}"
saida="$(mktemp -d)/vitrine"

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
if git ls-remote --exit-code --heads origin vitrine >/dev/null; then
  git fetch --depth=1 origin vitrine
  git worktree add --detach "$saida" FETCH_HEAD
  git -C "$saida" checkout -q --orphan "vitrine-$$"
else
  # Primeira vez: começa com as capturas que já estão no site.
  git worktree add --detach "$saida"
  git -C "$saida" checkout -q --orphan "vitrine-$$"
  git -C "$saida" rm -rfq .
  cp public/vitrine/* "$saida"/
fi

VITRINE_DIR="$saida" npm run vitrine

cd "$saida"
# Primeiro as imagens. O manifesto aponta para esse commit, que nunca muda, e por isso pode ficar em cache.
git add -A -- . ':!manifest.json'
git commit -qm "Capturas atuais"
base="https://cdn.jsdelivr.net/gh/$repo@$(git rev-parse HEAD)/"
node -e '
  const fs = require("fs");
  const m = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
  fs.writeFileSync("manifest.json", JSON.stringify({ verificadoEm: m.verificadoEm, base: process.argv[1], sites: m.sites }, null, 1) + "\n");
' "$base"
git add manifest.json
git commit -qm "Verificação de $(date -u +%Y-%m-%dT%H:%MZ)"
git push --force origin HEAD:refs/heads/vitrine
