# AOS Africa — Site vitrine

Site vitrine d'AOS Africa (CACE Sarl), agence de communication intégrée 360° basée à Abidjan.
Projet React + TypeScript + SCSS construit avec Vite.

## Stack

- React 19 + TypeScript
- React Router 7 (SPA)
- SCSS moderne (`@use`, variables, mixins, custom properties pour le thème)
- Vite 8

## Démarrage

```bash
npm install
npm run dev       # serveur de développement
npm run build     # vérification TypeScript + build de production
npm run preview   # prévisualisation du build
npm run lint      # vérification TypeScript seule
```

## Structure

```
src/
  components/
    layout/       Header, Footer, AppLayout, PageHero, contrôles globaux
    sections/     Sections de page réutilisables (Hero, Agence, Services…)
    ui/           Composants atomiques (Button, Icon, Reveal, Accordion…)
  context/        ThemeContext (thème clair/sombre)
  data/           Contenus typés (services, réalisations, équipe, FAQ, blog…)
  hooks/          Hooks partagés (meta, reduced motion, scroll lock)
  pages/          Une page par route + styles de page
  styles/         theme.scss, _variables.scss, _mixins.scss, global.scss, fonts.scss
  types/          Interfaces et types partagés
  utils/          Utilitaires (cn)
public/
  assets/images/  Images du site (arborescence WordPress conservée)
  assets/fonts/   Polices locales
  robots.txt, sitemap.xml
legacy/           Ancienne version statique + site WordPress téléchargé (référence)
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Accueil |
| `/agence` | L'Agence |
| `/services` | Métiers & Services |
| `/realisations` | Portfolio |
| `/realisations/:slug` | Étude de cas |
| `/equipe` | Équipe & Distinctions |
| `/blog` | News & Insights |
| `/blog/:slug` | Article |
| `/contact` | Contact |
| `/faq` | FAQ |
| `*` | 404 |

Les anciennes URL `/metiers` et `/team` redirigent vers `/services` et `/equipe`.

## Thème

Les couleurs et surfaces du thème sont exposées en custom properties CSS dans
`src/styles/theme.scss` (`:root` pour le thème clair, `[data-theme='dark']` pour le sombre).
`src/styles/_variables.scss` contient les tokens statiques (espacements, rayons, typographie)
et `src/styles/_mixins.scss` les mixins de layout et de responsive.

Le thème est géré par `ThemeProvider` : préférence système par défaut, choix de
l'utilisateur persisté dans `localStorage` (`aos-theme`) et appliqué avant le premier
rendu via le script inline de `index.html` pour éviter tout flash.

## Déploiement

Le site est une SPA : le serveur d'hébergement doit renvoyer `index.html` pour toutes
les routes inconnues (fallback d'historique). Avec Netlify, Vercel ou un serveur Nginx,
ajouter la règle de réécriture correspondante. Mettre à jour l'URL du domaine dans
`public/robots.txt` et `public/sitemap.xml` si nécessaire.
