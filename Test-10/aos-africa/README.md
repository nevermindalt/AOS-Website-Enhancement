# AOS Africa — site en React (Vite)

Modernisation du site AOS Africa : mêmes couleurs de marque (brun `#3C1D0B`, sable `#C3AC7E`, cuivre `#CA865F`), police Rubik,
thème clair / sombre, 4 langues (FR par défaut, EN, PT, ES), animations 3D.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production → dossier dist/
npm run preview    # tester le build
npm run check:i18n # liste les textes sans traduction EN/PT/ES
```

Déploiement : Netlify (`public/_redirects`) et Vercel (`vercel.json`) sont déjà configurés pour les routes (SPA).

## Pages (routes)

| Route | Fichier |
|---|---|
| `/` | `src/pages/Home.jsx` |
| `/agence` | `src/pages/Agency.jsx` |
| `/metiers` | `src/pages/Services.jsx` |
| `/realisations` | `src/pages/Works.jsx` |
| `/realisations/:slug` (9 projets) | `src/pages/Project.jsx` |
| `/contact` | `src/pages/Contact.jsx` |

## Composants réutilisables (`src/components`)

| Composant | Rôle |
|---|---|
| `Header`, `LangMenu`, `ThemeToggle` | Menu flottant arrondi, sélecteur de langue (drapeaux), bouton clair/sombre |
| `Footer` | Pied de page arrondi (logo, réseaux, navigation, coordonnées) |
| `Button` | Bouton principal (`to` = route, `#ancre`, `tel:`, `mailto:` ou lien externe) |
| `PageHero` | Bannière arrondie d'en-tête des pages |
| `SectionHead`, `Section` | Titre de section (sur-titre, titre avec `<em>` cuivre, texte) et bloc de page |
| `Cta` | Bandeau « Ensemble, donnons vie à vos idées » |
| `Brands` | 36 logos en 3 lignes (haut/bas → droite, milieu → gauche), gris → couleur au survol |
| `Counter` | Chiffre qui s'incrémente à l'écran |
| `ProjectRing` | Cylindre 3D des réalisations (attrapable à la souris) |
| `AfricaMap` | Carte d'Afrique en puzzle (pièces qui se dispersent / se réassemblent, ~15 s / ~4 s) |
| `OffersRing` | 9 offres : anneau 3D (4 s) puis grille 3×3 (7 s) |
| `Gallery` | Mosaïque + visionneuse photo (flèches, glisser, Échap) |
| `Icon` | Icônes SVG (`src/data/icons.json`) |

Hooks (`src/hooks`) : `useReveal` (apparitions au défilement), `useDragSpin` (cylindre attrapable), `useInView`, `useDocTitle`.

## Modifier le contenu

- **Un projet** (texte, photos, infos) : `src/data/projects.json` ; ses images sont dans `public/assets/img/p/<projet>/`.
  Pour ajouter un projet : l'ajouter dans `projects.json`, ajouter sa clé dans `PROJECT_KEYS` (`src/components/ProjectRing.jsx`)
  et créer ses visuels `public/assets/img/ring/<clé>-p.jpg` / `-pg.jpg` (couleur / gris) et `public/assets/img/map/<clé>-c.jpg` / `-g.jpg`.
- **Offres, FAQ, logos clients, réseaux sociaux** : `src/data/offers.json`, `faq.json`, `logos.json`, `social.json` (logos dans `public/assets/logos/`).
- **Chiffres clés** : `src/data/stats.js`.
- **Carte d'Afrique** : positions des pièces dans `src/data/africa.json` (générées ; ne pas éditer à la main).
- **Couleurs / thème** : variables CSS en haut de `src/styles/dk.css` (`:root` = sombre, `:root[data-theme=light]` = clair).

## Traductions

Le français est la langue source : chaque texte du code sert de clé dans `src/i18n/{en,pt,es}.json` (fonction `t('texte français')`).
Pour traduire un nouveau texte : écrire `t('Mon texte')` dans le composant, ajouter la clé dans les 3 fichiers JSON, puis lancer `npm run check:i18n`.
⚠ Les traductions actuelles sont automatiques : à faire relire par une personne de langue maternelle avant mise en ligne.

## À brancher par l'équipe

- **Formulaire de contact** (`Contact.jsx`) : il ouvre pour l'instant la messagerie (`mailto:`). Remplacer par un envoi vers l'API / service d'e-mail.
- **Vidéo de présentation** (`VideoDialog.jsx`) : insérer la vidéo de l'agence.
- **Carte Google** (page Contact) : intégrée par iframe.
