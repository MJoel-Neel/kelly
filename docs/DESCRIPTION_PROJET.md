# Description du projet

## Présentation

KELLY est un portfolio personnel statique destiné à présenter un profil, un parcours de formation, une expérience, des réalisations et des moyens de contact. Le site reprend le point de départ visuel du mini-projet fourni, puis le réorganise en une page unique responsive.

## Objectifs

- Présenter les informations essentielles avec une hiérarchie visuelle claire.
- Proposer une expérience adaptée aux écrans mobiles, tablettes et ordinateurs.
- Faciliter la mise à jour des informations grâce à un fichier de données centralisé.
- Améliorer l’accessibilité, la performance et les bases du référencement.
- Garder une architecture simple, sans framework ni dépendances superflues.

## Public visé

Visiteurs souhaitant découvrir le profil, le parcours et les réalisations de la personne présentée.

## Contenu

- Accueil : titre, introduction et accès aux principales sections.
- À propos : présentation et informations factuelles.
- Parcours : expérience professionnelle et formation.
- Projets : liste alimentée depuis la configuration ; état neutre si aucun projet n’est renseigné.
- Contact : liens vers les profils publics renseignés.

## Choix techniques

- HTML5 sémantique pour la structure.
- CSS moderne pour la mise en page, les thèmes, les animations et le hero 3D.
- JavaScript natif pour injecter les données, gérer la navigation mobile, le thème et les animations.
- JSON-LD `Person` et métadonnées sociales pour les moteurs de recherche et plateformes de partage.

## Limites connues

- Pas de backend, de base de données, de formulaire serveur ou de système d’administration.
- Les projets, coordonnées et autres informations doivent être modifiés dans `assets/js/site-data.js`.
- L’aperçu social est une image SVG ; certaines plateformes peuvent préférer une image PNG/JPG.
- Les informations personnelles affichées sont limitées aux éléments connus lors de la réalisation. Les informations manquantes ne sont pas inventées.
