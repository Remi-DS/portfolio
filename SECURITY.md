# Sécurité — note pour le dépôt

## Ce qui est en place

- Scan de secrets à chaque push/PR via **gitleaks** (action + exécution locale possible).
- **Dependabot** hebdomadaire pour les actions GitHub.
- Vérifications statiques (`scripts/security-check.sh`) : en-têtes meta, liens externes, absence de scripts tiers/inline et d'API d'injection HTML.
- `Content-Security-Policy`, `Referrer-Policy`, `X-Content-Type-Options` et `Permissions-Policy` déclarés dans les deux pages.
- Aucun secret dans le code ni dans l'historique git (vérifié avec gitleaks 8.30.1 et trufflehog 3.100.2).
- Aucune dépendance npm : `npm audit` renvoie `ENOLOCK`, il n'y a pas de lockfile à auditer.

## Limites de l'hébergement GitHub Pages

GitHub Pages ne permet pas d'en-têtes HTTP personnalisés. Par conséquent :

- `frame-ancestors 'none'` et `X-Frame-Options` ne peuvent pas être appliqués ; ils ont été volontairement retirés des `<meta>` car les navigateurs les ignorent.
- `HSTS` est déjà fourni par GitHub sur `*.github.io` (`max-age=31556952`).
- Un `Strict-Transport-Security` plus long ou un CSP en en-tête nécessiteraient un proxy/serveur (Cloudflare Worker, Netlify, etc.).

## À activer côté GitHub (hors dépôt, nécessite les droits admin)

1. Branch protection sur `main` : exigence de PR + 1 review + checks réussis.
2. Secret scanning + push protection (repo public : gratuit).
3. Code scanning (GitHub Advanced Security / CodeQL si disponible).
4. Déclarer un `SECURITY.md` public et un canal de signalement.

## Révocation / rotation

Aucune clé, token ou mot de passe trouvé : aucune révocation à faire. Si une intégration est ajoutée plus tard, mets la valeur réelle dans une variable d'environnement (voir `.env.example`), jamais dans le dépôt ; une valeur déjà poussée sur GitHub doit être considérée comme compromise et révoquée.

## Outils utilisés pour l'audit

- gitleaks 8.30.1 (code + historique git complet)
- trufflehog 3.100.2 (système de fichiers + historique git)
- npm audit 11.12.1 (pas de lockfile : non applicable)
- Vérification des en-têtes HTTP de `https://remi-ds.github.io/portfolio/`
- Navigation navigateur pour valider l'absence d'erreur CSP
