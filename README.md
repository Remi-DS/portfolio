# Rémi Touton — Portfolio

**En ligne : <https://remi-ds.github.io/portfolio/>**

Site portfolio statique de Rémi Touton, product designer spécialisé en design systems.

Conçu et codé à la main : HTML, CSS et JavaScript natif, sans framework ni build.
Le site reprend les codes d'un outil de design (curseur collaboratif, sélection,
tokens interactifs, case studies) au service du contenu.

## Structure

```
.
├── index.html                  # page unique
├── assets/
│   ├── css/style.css           # design tokens, layout, composants, responsive
│   ├── js/main.js              # curseur, case studies, playground, animations
│   ├── img/                    # visuels extraits du book + portrait
│   ├── favicon.svg
│   └── remi-touton-cv.pdf
└── README.md
```

## Voir le site en local

Aucune dépendance. Un simple serveur statique suffit :

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Fonctionnalités

- **Curseur collaboratif** façon Figma, avec libellé contextuel (« Voir », « Copier »…).
- **Case studies** en overlay : contexte, objectif, rôle, résultats, extraits du book.
- **Playground design system** : tokens copiables, échelle typographique, espacements, composants réels.
- **Démo IA locale** : transformation de briefs en fiches composant (scriptée, aucun modèle connecté).
- **Micro-interactions** : reveals au scroll, compteurs, aperçus au survol, boutons magnétiques.
- **Accessibilité** : navigation clavier, focus visible, contrastes AA, `prefers-reduced-motion`.
- **Responsive** mobile / tablette / desktop.

## Déploiement — GitHub Pages

Le site est servi depuis la branche `main`, à la racine du dépôt.

- Dépôt : <https://github.com/Remi-DS/portfolio>
- Pages : branche `main`, dossier `/ (root)`

Pour publier une modification :

```bash
git add -A
git commit -m "Mise à jour du contenu"
git push origin main
```

GitHub Pages reconstruit le site automatiquement en une minute environ.

## Personnalisation rapide

- Couleurs, typographies, espacements : variables CSS en tête de `assets/css/style.css`.
- Contenu des case studies : objet `CASES` dans `assets/js/main.js`.
- Coordonnées : `index.html` (section contact, footer, métadonnées).

---

© 2026 Rémi Touton — remi.touton@gmail.com
