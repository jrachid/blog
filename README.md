# blog

Le blog de Rachid Jeffali, servi sur https://jrachid.github.io/blog/. Site statique Astro : les articles sont des fichiers Markdown, GitHub Pages les met en ligne à chaque push sur `master`.

## Publier un article

```bash
npm run new -- "Titre de l'article" --kind measure --tags "postgres,python"
npm run dev            # http://localhost:4321/blog/ ; les brouillons s'y affichent
```

1. `npm run new` crée `src/content/blog/<titre-en-minuscules>.md`, daté du jour, en brouillon (`draft: true`).
2. Écrire en Markdown, remplir `description` (elle sert de chapô, de résumé dans la liste et dans le flux RSS).
3. Relire avec `npm run dev`.
4. Passer `draft: false`, commiter, pousser sur `master` : le workflow `deploy` construit et publie en deux minutes environ.

Le brouillon `src/content/blog/writing-guide.md` montre tout ce qu'un article peut contenir ; il ne part jamais en ligne.

## Ce qu'un article peut contenir

| Élément | Comment l'écrire |
| --- | --- |
| Type | `kind: essay` (long texte argumenté), `measure` (expérience reproductible, scripts fournis), `note` (court constat) ; chaque type a son papier teinté |
| Note de marge | une note de bas de page Markdown, `texte[^1]` puis `[^1]: la source`. Elle se place dans la marge à hauteur de son appel, et sous le paragraphe sur téléphone |
| Code | un bloc ```` ```python ````, ```` ```sql ````… ; ```` ```console ```` pour une sortie de terminal |
| Tableau de mesures | un tableau Markdown ; aligner à droite (`---:`) les colonnes de chiffres pour les mettre en chasse fixe |
| Étiquettes | `tags: ["postgres", "python"]` ; une page par étiquette est créée toute seule |
| Mise à jour | `updatedDate: 2026-12-01` |
| Article publié ailleurs d'abord | `canonical: https://…` |

La règle du blog : chaque chiffre a sa note de marge qui dit quel script, quelle version, quelles données.

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run new -- "Titre"` | crée un brouillon |
| `npm run dev` | serveur local avec les brouillons |
| `npm run check` | vérifie les métadonnées des articles et les types |
| `npm run build` | vérifie puis construit le site dans `dist/` (ce que fait la CI) |
| `npm run preview` | sert `dist/` en local, sans les brouillons |

## Réglages

Le nom du site, la phrase d'accueil et les types d'article sont dans `src/consts.ts` ; les couleurs, en tête de `src/styles/global.css` (une teinte, `--hue`, et un accent).
