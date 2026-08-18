# Mon App React – Instructions

## 1. Installer les outils (sur votre ordinateur)

1. **VSCode** : téléchargez et installez depuis https://code.visualstudio.com/
2. **Node.js** : téléchargez la version **LTS** depuis https://nodejs.org/en et installez-la.
   Vérifiez l'installation dans un terminal :
   ```
   node -v
   npm -v
   ```

## 2. Récupérer le projet

1. Téléchargez et décompressez `mon-app-react.tar.gz`.
2. Ouvrez le dossier `mon-app-react` dans VSCode.
3. Ouvrez un terminal dans VSCode (`Ctrl+` ` `) et installez les dépendances (le dossier
   `node_modules` n'est pas inclus dans l'archive pour rester léger) :
   ```
   npm install
   ```

## 3. Lancer le projet

```
npm start
```

Cela ouvre automatiquement l'application dans votre navigateur à l'adresse
`http://localhost:3000`.

## 4. Ce qui a été fait

- Projet généré avec `npx create-react-app mon-app-react`
- Dans `src/`, tous les fichiers ont été supprimés sauf `index.js` et `reportWebVitals.js`
- `react-bootstrap` et `bootstrap` ont été installés (`npm install react-bootstrap bootstrap`)
  et le CSS de Bootstrap est importé dans `index.js`
- Un nouveau `src/App.js` a été créé avec :
  - un **Fragment** React (`<Fragment>...</Fragment>`) englobant tout le rendu, pour éviter
    d'ajouter un `<div>` inutile au DOM
  - une `<div className="App">` à l'intérieur du Fragment
  - une **Navbar** (`react-bootstrap`)
  - un **titre**
  - **3 Cards** (`react-bootstrap`) affichées côte à côte

## 5. À propos des Fragments React

Un Fragment (`<React.Fragment>` ou `<>...</>`) permet de regrouper plusieurs éléments
sans ajouter de nœud supplémentaire dans le DOM. C'est utile quand un composant doit
retourner plusieurs éléments (React exige un seul élément racine) sans polluer le HTML
final avec des `<div>` superflus.
Documentation : https://react.dev/reference/react/Fragment
