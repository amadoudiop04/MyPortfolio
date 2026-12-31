# MyPortfolio

Le titre d’accueil utilise [Masked Heading de React Bits](https://reactbits.dev/text-animations/masked-heading) avec GSAP et la vidéo publique de son aperçu « Cinema ». Le composant est distribué avec sa [licence](src/components/container/MaskedHeading.LICENSE.txt).

## Blog

La page `/blog` liste les articles du plus récent au plus ancien. Chaque article a sa propre URL (`/blog/<slug>`), une miniature, un résumé, un texte et des sources. Les anciennes adresses `/newsletter` et `/newsletter/<slug>` redirigent vers leurs équivalents dans le blog.

### Préparer un article avec Copilot

Une fois le profil [Blog Editor](.github/agents/newsletter-editor.agent.md) présent sur la branche par défaut du dépôt, sélectionne-le dans Copilot cloud agent sur GitHub (la fonctionnalité doit être activée pour le dépôt). Donne-lui ton brouillon, une miniature que tu as le droit d’utiliser, la date de publication et les liens vers tes sources. Si l’article n’en a pas, indique-le. Exemple de consigne : « Prépare cet article pour le blog à partir de mon brouillon, puis soumets-le en pull request pour relecture. »

Relis la pull request, notamment le texte, les liens et l’image. L’agent ne fusionne rien. Si Netlify est configuré pour déployer la branche de production, c’est la fusion sur cette branche qui rendra l’article public. Ne transmets pas de données confidentielles dans la tâche ou dans la pull request.

### Ajouter un article manuellement

Place la miniature dans `public/newsletter/` et ajoute une entrée à [articles.json](src/pages/newsletter/articles.json). Exemple de structure à adapter :

```json
{
  "slug": "mon-article",
  "title": "Titre de mon article",
  "date": "2026-12-20",
  "summary": "Un court résumé visible dans la liste et en tête de l’article.",
  "thumbnail": {
    "src": "/newsletter/mon-article.webp",
    "alt": "Description utile de la miniature"
  },
  "sections": [
    {
      "heading": "Première partie",
      "paragraphs": [
        {
          "text": "Premier paragraphe.",
          "sources": [
            { "label": "Documentation React", "url": "https://react.dev/" }
          ]
        },
        { "text": "Deuxième paragraphe." }
      ]
    }
  ]
}
```

Utilise un slug unique en minuscules avec des tirets et une date au format `AAAA-MM-JJ`. Le résumé s’affiche déjà en tête de l’article : ne le répète pas dans `sections`. Le champ `heading` est facultatif. Ajoute les références dans `sources` sur le paragraphe concerné ; omets ce champ si le paragraphe n’en a pas. Pour prévisualiser, lance `npm start` et ouvre `/blog`.
