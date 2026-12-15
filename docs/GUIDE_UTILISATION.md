# Guide d’utilisation

## 1. Lancer le portfolio

Le projet est statique. Il suffit d’ouvrir `index.html` dans un navigateur. Pour un environnement local plus proche d’un hébergement web, lancer `python3 -m http.server 8000` à la racine et visiter `http://localhost:8000`.

## 2. Modifier le contenu

Ouvrir `assets/js/site-data.js`. Ce fichier est la source centrale des textes et informations affichés sur le site.

### Identité et introduction
Modifier `identity` pour changer le nom affiché, le rôle, la localisation, le texte d’introduction et le titre du hero. Le champ `headline` accepte un court balisage HTML pour mettre en évidence une partie du titre ; conserver uniquement du HTML simple et maîtrisé.

### À propos
`about.paragraphs` contient les paragraphes de présentation. `about.facts` contient les petites informations synthétiques affichées sous le texte.

### Expérience et formation
`experience` et `education` sont des tableaux. Chaque entrée peut être ajoutée, modifiée ou supprimée. Les champs `tags` sont facultatifs.

### Projets
Ajouter des objets au tableau `projects`, par exemple :

```js
{
  name: "Nom du projet",
  description: "Description factuelle et concise.",
  url: "https://exemple.com",
  tags: ["HTML", "CSS", "JavaScript"]
}
```

Le lien est affiché uniquement si son URL utilise HTTP ou HTTPS.

### Réseaux et contact
Modifier `links.github` et `links.linkedin`. L’adresse e-mail est facultative : elle n’apparaît que si `contact.email` contient une adresse valide. Ne pas laisser de fausses coordonnées dans le fichier.

### Référencement
Le titre, la description et l’URL de référencement sont regroupés dans `seo`. Le domaine est également présent dans `index.html`, `robots.txt` et `sitemap.xml`. Modifier ces fichiers ensemble lors d’un changement de domaine.

## 3. Changer les couleurs et la mise en page

Les couleurs, espacements, rayons et dimensions globales sont définis par les variables CSS au début de `assets/css/styles.css`. Les règles responsive sont regroupées dans les media queries en fin de fichier.

## 4. Thème clair/sombre

Le bouton dans l’en-tête alterne entre les deux thèmes. Le choix est mémorisé dans le stockage local du navigateur si celui-ci est disponible.

## 5. Ajouter des ressources

Placer les images dans `assets/images/`, puis utiliser des chemins relatifs depuis `index.html` ou le fichier CSS. Optimiser les images avant publication pour limiter leur poids.

## 6. Avant publication

- Vérifier les informations personnelles et les liens.
- Remplacer le domaine d’exemple/déploiement si nécessaire dans les métadonnées et le sitemap.
- Vérifier les liens externes et l’affichage mobile.
- Vérifier la lisibilité en thème clair et sombre.
- Ne pas ajouter de données personnelles sensibles ou non destinées à être publiques.
