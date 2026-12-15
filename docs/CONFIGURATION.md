# Configuration

## Fichier de référence

Modifier `assets/js/site-data.js`. Les valeurs sont organisées dans `window.SITE_DATA`.

| Clé | Rôle |
|---|---|
| `identity` | Nom, rôle, localisation, titre et introduction |
| `about` | Texte de présentation et faits synthétiques |
| `experience` | Tableau des expériences |
| `education` | Tableau des formations |
| `projects` | Tableau des projets |
| `links` | URL des profils publics |
| `contact` | Coordonnées facultatives |
| `seo` | Titre, description et URL canonique |
| `footer` | Note affichée en pied de page |

## Exemple d’ajout de projet

```js
projects: [
  {
    name: "Nom exact du projet",
    description: "Ce que le projet réalise réellement.",
    url: "https://github.com/compte/depot",
    tags: ["Technologie 1", "Technologie 2"]
  }
]
```

Les 12 projets actuellement renseignés sont des entrées d’exemple déjà liées aux dépôts GitHub fournis. Pour chaque projet, `name`, `description`, `url` et `tags` sont modifiables. Les descriptions restent volontairement générales lorsque le contenu technique du dépôt n’a pas pu être vérifié.

## Informations facultatives

- `contact.email` : chaîne vide par défaut ; renseigner une adresse publique valide pour faire apparaître un lien e-mail.
- `contact.phone` : réservé à une évolution de la section contact ; aucune donnée n’est affichée actuellement à partir de ce champ.
- `links` : les URL non valides ou non HTTP(S) ne sont pas rendues.

## Domaine et SEO

Le domaine actuellement inscrit dans le projet est `https://kelly-nu-fawn.vercel.app/`, repris de l’URL de déploiement connue du dépôt source. Si le site est publié ailleurs, remplacer cette URL dans :

1. `assets/js/site-data.js` → `seo.url`
2. `index.html` → canonical et `og:url`
3. `robots.txt` → Sitemap
4. `sitemap.xml` → URL de la page

Mettre également à jour les URL d’image sociale si le site est déplacé vers un domaine qui ne sert pas les mêmes chemins.

## Personnalisation graphique

Modifier les variables CSS de `:root` et `:root[data-theme="light"]` dans `assets/css/styles.css`. Les points de rupture responsive sont regroupés dans les media queries de fin de fichier.
