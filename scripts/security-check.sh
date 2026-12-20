#!/usr/bin/env bash
set -euo pipefail

fail() { echo "FAIL: $1" >&2; exit 1; }

# En-têtes de sécurité et CSP sur les deux pages
for page in index.html v2.html; do
  for meta in "Content-Security-Policy" "Referrer-Policy" "X-Content-Type-Options" "Permissions-Policy"; do
    grep -q "http-equiv=\"$meta\"" "$page" || fail "$page: $meta manquant"
  done
done

# Liens externes : rien de cassé
if grep -rn 'target="_blank"' --include='*.html' . | grep -v 'noopener noreferrer'; then
  fail "lien target=_blank sans noopener noreferrer"
fi

# Pas de script tiers, pas d'injection HTML dynamique, pas d'inline script
if grep -rnE '<script[^>]*(src="https?:|>[[:space:]]*$)' --include='*.html' . | grep -v 'application/ld+json'; then
  fail "script externe ou inline inattendu"
fi
if grep -rn 'innerHTML\|eval(\|new Function' assets/js; then
  fail "API d'injection dynamique détectée"
fi

# Fichiers d'environnement jamais versionnés
if git ls-files | grep -E '(^|/)\.env' | grep -v '\.env\.example$'; then
  fail "fichier .env versionné"
fi

echo "OK: checks de sécurité statiques"
