# Architecture technique

## Vue d’ensemble

Le site est une application statique monopage. Le navigateur charge `index.html`, les styles CSS et deux fichiers JavaScript locaux. Aucun serveur applicatif n’est requis.

```text
Navigateur
   |
   +-- index.html
   |     +-- structure sémantique et métadonnées
   |
   +-- assets/css/styles.css
   |     +-- design system, responsive, thèmes, animations
   |
   +-- assets/js/site-data.js
   |     +-- source centrale des données éditoriales
   |
   +-- assets/js/app.js
         +-- rendu des sections
         +-- navigation mobile
         +-- thème clair/sombre
         +-- animations d’apparition
```

## Responsabilités

### `index.html`
Contient la structure HTML, les points d’ancrage, les éléments de navigation, les métadonnées SEO, les données structurées et les références aux ressources locales.

### `assets/js/site-data.js`
Contient les données éditoriales : identité, introduction, présentation, expérience, formation, projets, réseaux sociaux, contact et SEO. Il s’agit du point principal de personnalisation.

### `assets/js/app.js`
Lit `window.SITE_DATA`, injecte les textes et listes, valide les URL externes avant leur affichage, initialise le menu mobile, le thème, le bouton de retour en haut et les animations pilotées par IntersectionObserver.

### `assets/css/styles.css`
Définit les variables de thème, les composants visuels, la composition 3D du hero, les grilles, les points de rupture responsive et les règles de réduction des animations.

## Flux de rendu des données

1. Le navigateur analyse `index.html`.
2. Les scripts `defer` chargent la configuration puis le code applicatif.
3. `app.js` lit `window.SITE_DATA`.
4. Les listes (expérience, formation, projets, liens) sont rendues dans leurs conteneurs dédiés.
5. Les interactions sont attachées aux contrôles de la page.

Les paragraphes et valeurs textuelles ordinaires sont échappés avant insertion HTML. Le titre principal `identity.headline` est volontairement prévu pour accepter une courte balise de mise en forme : ne pas y placer de contenu non fiable.

## Sécurité et dépendances

- Aucune dépendance JavaScript tierce.
- Aucun secret, jeton ou identifiant privé requis.
- Les liens externes sont limités à HTTP/HTTPS et ouverts avec `rel="noopener noreferrer"`.
- Le site ne collecte ni ne transmet de données.
- Le stockage local est utilisé uniquement pour mémoriser le thème ; son indisponibilité n’empêche pas le site de fonctionner.
