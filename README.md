# Portfolio de Tasnim Manaa

Site bilingue (français et anglais) en React et Vite, sans base de données.

## Lancer le site

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm run dev       # site local, adresse affichée dans le terminal
npm run build     # version finale dans dist/
npm run preview   # vérifier la version finale
```

## Ajouter une photo, une capture ou le CV

Déposez le fichier dans `src/assets/personal/` avec le nom exact. Il apparaît tout seul, sans toucher au code.
La liste des noms est dans `src/assets/personal/LISEZ-MOI.md` (exemple : `cv.pdf`, `trophy-best-counselor-2026.jpg`).

Cartes JCI : masquez le numéro de membre et la date de naissance avant de les ajouter.

## Modifier les textes

| Fichier | Contenu |
|---|---|
| `src/data/profile.js` | présentation, objectifs 2027, parcours IA, compétences, liens |
| `src/data/projects.js` | projets |
| `src/data/journey.js` | expériences, distinctions, cartes de membre |
| `src/data/certificates.js` | certificats et adhésions IEEE |
| `src/data/ui.js` | menus, boutons, titres, carte Shinobi 2.0 |
| `src/styles.css` | couleurs, tout en haut du fichier |

Chaque texte s'écrit deux fois : `{ fr: '...', en: '...' }`.

### Ajouter un certificat

1. Le fichier original va dans `public/certificates/originals/`.
2. Une image `.webp` du même nom va dans `public/certificates/previews/`.
3. Copiez une ligne dans `src/data/certificates.js` et changez les informations.

### Ajouter une capture à un projet

Mettez l'image `.webp` dans `public/projects/<projet>/`, puis ajoutez une ligne dans `shots` (`src/data/projects.js`).

## Avant de partager le site

`SHOW_PLACEHOLDERS` vaut `false` dans `src/config.js` : les cadres vides et le bouton CV restent cachés. Dès qu'une photo ou `cv.pdf` est déposé dans `src/assets/personal/`, il s'affiche. Mettez `true` pour revoir ce qui manque.

Quand le dépôt Planner 2027 sera public, ajoutez son lien dans `src/data/projects.js`.

Lancez ensuite `npm run build` et vérifiez avec `npm run preview`.

## Mettre en ligne avec Vercel

1. Créez un dépôt GitHub et envoyez-y ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/Tasnim-Manaa/NOM-DU-DEPOT.git
   git push -u origin main
   ```
2. Sur vercel.com, choisissez « Add New Project » et importez le dépôt.
3. Vercel reconnaît Vite : commande `npm run build`, dossier `dist`. Cliquez sur « Deploy ».

Chaque `git push` met ensuite le site à jour. Le même dossier `dist` marche aussi sur Netlify et GitHub Pages.

## Structure

```
public/projects/       captures des projets
public/reports/        rapport de conception d'OliveConnect
public/certificates/   originals (fichiers d'origine) et previews (aperçus)
src/config.js          affichage des « À compléter »
src/data/              tous les textes
src/assets/personal/   photos, captures et CV à ajouter
src/components/        sections du site
src/styles.css         couleurs et mise en page
```
