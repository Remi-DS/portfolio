# Rémi Touton — Portfolio

Site portfolio statique de **Rémi Touton**, Product Designer spécialisé en design systems.

- **Langue** : français
- **Ton** : sobre
- **Stack** : HTML / CSS / JavaScript vanilla (aucun framework, aucun build)
- **Déploiement** : GitHub Pages via GitHub Actions

## Contenu

Le site reprend l’ensemble des informations du CV et du portfolio :
- profil / positionnement (Design System, accessibilité, éco-conception, apprentissage IA)
- 6 projets (Canopée, Refonte AXA.fr, Parcours remboursement, Card Radio, Header Mobile, UI Kit Mon AXA)
- expérience, formation, compétences, outils, langues, centres d’intérêt
- contact (email, LinkedIn, GitHub) + CV téléchargeable

## Structure

```text
.
├── index.html
├── assets/
│   ├── css/style.css      # tokens, layout, composants, responsive
│   ├── js/main.js         # curseur "Rémi", case studies, interactions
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

Repo : `Remi-Portfolio` (owner: `K0upa`)  
URL cible : `https://k0upa.github.io/Remi-Portfolio/`

1. Pousser sur la branche `main`.
2. Dans GitHub : **Settings → Pages → Source = GitHub Actions**.
3. Le workflow `.github/workflows/deploy.yml` publie le site automatiquement.

## Notes

- Le site respecte `prefers-reduced-motion` (animations/cursor réduits).
- Le numéro de téléphone du CV est volontairement masqué sur le site.
- La palette peut être ajustée dans les tokens CSS pour correspondre exactement au portfolio Figma.

---

© Rémi Touton — remi.touton@gmail.com
