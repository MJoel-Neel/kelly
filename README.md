# KELLY — Portfolio personnel

Portfolio web personnel de Marie-Joel Allohan. Le projet est volontairement réalisé en **HTML, CSS et JavaScript natifs** : aucune installation, aucun gestionnaire de paquets et aucune dépendance JavaScript ne sont nécessaires.

## Démarrer

1. Décompresser l’archive.
2. Ouvrir `index.html` dans un navigateur moderne.

Pour tester le site via un serveur local, lancer depuis la racine du projet :

```bash
python3 -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Personnaliser les informations

Toutes les données éditoriales sont centralisées dans :

```text
assets/js/site-data.js
```

Modifier les valeurs de `identity`, `about`, `experience`, `education`, `projects`, `links`, `contact`, `seo` et `footer`. Les sections du site sont alimentées par ce fichier.

- Pour ajouter un projet, ajouter un objet au tableau `projects`.
- Pour modifier les profils sociaux, changer les URL dans `links`.
- Pour afficher une adresse e-mail, renseigner `contact.email` avec une adresse valide.
- Pour afficher un numéro, le renseigner dans `contact.phone` et adapter la présentation dans `assets/js/app.js` si souhaité.
- Pour mettre à jour le domaine, modifier les URL canoniques/SEO dans `index.html`, `assets/js/site-data.js`, `robots.txt` et `sitemap.xml`.

Ne pas publier d’informations privées ou de coordonnées sans vérifier qu’elles peuvent être rendues publiques.

## Structure

```text
.
├── index.html
├── favicon.ico
├── favicon.svg
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/styles.css
│   ├── js/site-data.js
│   ├── js/app.js
│   └── images/
└── docs/
```

## Fonctionnalités

- Présentation d’accueil avec illustration 3D réalisée en CSS.
- Navigation responsive avec menu mobile.
- Sections À propos, Parcours, Projets (12 dépôts GitHub) et Contact.
- Thèmes clair et sombre (préférence conservée localement lorsque le navigateur l’autorise).
- Animations d’apparition respectant `prefers-reduced-motion`.
- Navigation clavier, lien d’évitement et états de focus visibles.
- Métadonnées SEO, Open Graph, Twitter Cards, données structurées Person, favicon et sitemap.
- Aucune bibliothèque externe ou ressource distante requise pour le rendu.

## Documentation

- [Guide d’utilisation](docs/GUIDE_UTILISATION.md)
- [Description du projet](docs/DESCRIPTION_PROJET.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Configuration](docs/CONFIGURATION.md)

## Vérification

Le site ne possède pas de suite de tests automatisés ni de compilation, car il s’agit d’un site statique sans dépendances. Les contrôles de cohérence des fichiers, de l’archive et des références locales peuvent être exécutés sans installation. Une vérification visuelle sur plusieurs navigateurs et tailles d’écran reste recommandée avant mise en production.

## Déploiement

Le site peut être publié sur tout hébergement statique (GitHub Pages, Vercel, Netlify ou serveur web classique). Déployer le contenu de la racine du projet. Après changement de domaine, mettre à jour les références SEO indiquées plus haut.

## Ressource d’origine

L’image d’arrière-plan fournie dans l’archive d’origine est conservée sous `assets/images/hero-bg-original.jpg` à titre de ressource source. Le nouveau hero utilise une composition CSS 3D et ne dépend plus de cette image.
