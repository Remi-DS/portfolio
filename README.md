# Rémi Touton — Portfolio

Site portfolio statique de **Rémi Touton**, Product Designer spécialisé en design systems.

Palette : fond `#FAFAFA`, accent secondaire `#083D77`.  
Typographies : **Hurme Geometric Sans 4** (titres) et **Inter** (texte).

- **Langue** : français
- **Ton** : sobre
- **Stack** : HTML / CSS / JavaScript vanilla (aucun framework, aucun build)
- **Déploiement** : GitHub Pages (branche `main`, racine)

## Contenu

Le site reprend l’ensemble des informations du CV et du portfolio :
- profil / positionnement (Design System, accessibilité, éco-conception, apprentissage IA)
- 6 projets (Canopée, Refonte AXA.fr, Parcours remboursement, Card Radio, Header Mobile, UI Kit Mon AXA)
- expérience, formation, compétences, outils, langues, centres d’intérêt
- contact (email, LinkedIn, GitHub) + CV téléchargeable

## Structure

```text
.
├── index.html             # version 1 — éditorial chaud
├── v2.html                # version 2 — planche de design review
├── assets/
│   ├── css/style.css      # tokens, layout, composants, responsive
│   ├── css/v2.css         # surcharge de la v2 (papier froid + vermillon)
│   ├── js/main.js         # curseur "Rémi", case studies, interactions
│   ├── js/v2.js           # interactions de la v2
│   ├── img/               # visuels (book / projets)
│   ├── cv/Remi-Touton-CV.pdf
│   └── favicon.svg
├── .github/workflows/deploy.yml
├── robots.txt
└── sitemap.xml
```

## Lancer en local

Aucune dépendance. Depuis la racine du projet :

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Personnalisation

- **Contenu / textes / projets** : `index.html` (sections) et `assets/js/main.js` (objet `CASES` pour les case studies).
- **Couleurs / typographies / espacements** : variables CSS en haut de `assets/css/style.css` (`:root`).
- **Images projets** : remplacer/ajouter les fichiers dans `assets/img/` et mettre à jour les références dans `index.html` + `assets/js/main.js`.
- **CV** : remplacer `assets/cv/Remi-Touton-CV.pdf`.

## Déploiement (GitHub Pages)

Repo : `portfolio` (owner: `Remi-DS`)  
V1 : `https://remi-ds.github.io/portfolio/`  
V2 : `https://remi-ds.github.io/portfolio/v2.html`

1. Pousser sur la branche `main`.
2. Dans GitHub : **Settings → Pages → Source = Deploy from a branch**, branche `main`, dossier `/`.
3. Le site est publié à la racine ; le tag `v1` fige la première direction.

## Deux directions

- **V1** (`index.html`) : éditorial chaud, papier #F1EFE9, cobalt et lime, Archivo + Instrument Serif.
- **V2** (`v2.html`) : planche de design review — papier froid, graphite, un seul accent vermillon, spécimen de composant annoté, Instrument Sans + IBM Plex Mono. `noindex` tant qu’elle reste une variante.

## Notes

- Le site respecte `prefers-reduced-motion` (animations/cursor réduits).
- Le numéro de téléphone du CV est volontairement masqué sur le site.
- La palette peut être ajustée dans les tokens CSS pour correspondre exactement au portfolio Figma.

---

© Rémi Touton — remi.touton@gmail.com
