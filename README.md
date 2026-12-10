# @switchcompagnie/design

Kit de design de [Switch Compagnie](https://switchcompagnie.eu) pour les sites Laravel avec Tailwind CSS 4 : thèmes clair et sombre, composants `sc-*`, polices Inter, Orbitron et Space Mono, logos, et les scripts communs `guard.js` et `cookie.js`.

Référence visuelle et markup des composants : [storybook.switchcompagnie.eu](https://storybook.switchcompagnie.eu).

## Installation

```bash
npm install @switchcompagnie/design
```

Avant la publication sur npm, ou pour figer une version précise :

```bash
npm install https://github.com/SwitchCompagnie/SwitchCompagnie-Design/releases/download/v1.1.1/switchcompagnie-design-1.1.1.tgz --allow-remote=root
```

npm 12 refuse par défaut les archives distantes : ajouter `allow-remote=root` au `.npmrc` du projet pour l'autoriser sur les dépendances directes seulement.

## Laravel + Tailwind CSS 4

Dans `resources/css/app.css` :

```css
@import 'tailwindcss';
@import '@switchcompagnie/design/tailwind.css';

@source '../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php';
@source '../../storage/framework/views/*.php';
@source '../**/*.blade.php';
@source '../**/*.js';
```

Ce que l'import apporte :

- les polices auto-hébergées (Vite les copie dans `public/build`) ;
- les variables `--sc-*` des thèmes sombre (par défaut) et clair ;
- les classes `sc-btn`, `sc-btn-outline`, `sc-card`, `sc-card-3d`, `sc-glass`, `sc-glass-strong`, `sc-badge`, `sc-dot-label`, `sc-input`, `sc-label`, `sc-checkbox`, `sc-prose`, `sc-toast`, `sc-section-heading`, `sc-divider`… ;
- le variant `light:` (`light:bg-white`, `light:text-black/60`…) ;
- les utilitaires `font-sans`, `font-display`, `font-mono`, `bg-sc-bg`, `text-sc-fg`.

Le thème se choisit sur la balise `<html>` :

```html
<html data-theme="dark">
<html data-theme="light">
```

Compléments optionnels du site principal (préchargeur, effets de texte) :

```css
@import '@switchcompagnie/design/css/extras.css';
```

## Scripts guard.js et cookie.js

Ils ne dépendent ni de Tailwind ni du reste du kit : un projet en Tailwind 3, ou sans Tailwind, peut installer le package pour ses seuls scripts.

Les mêmes scripts que switchcompagnie.eu, servis par le projet lui-même. Dans `vite.config.js`, ajouter les deux fichiers aux entrées :

```js
input: [
    'resources/css/app.css',
    'resources/js/app.js',
    'node_modules/@switchcompagnie/design/js/guard.js',
    'node_modules/@switchcompagnie/design/js/cookie.js',
],
```

Puis dans le `<head>` du layout :

```blade
<script src="{{ Vite::asset('node_modules/@switchcompagnie/design/js/guard.js') }}" defer></script>
<script
    src="{{ Vite::asset('node_modules/@switchcompagnie/design/js/cookie.js') }}"
    defer
    data-lang="{{ app()->getLocale() === 'en' ? 'en' : 'fr' }}"
    data-privacy-url="https://switchcompagnie.eu/legal/privacy"
    data-theme="auto"
></script>
```

- `guard.js` : protection du contenu (clic droit, sélection, copie, outils de développement) et message dans la console.
- `cookie.js` : avis cookies. Réglages possibles sur la balise : `data-lang` (`fr`, `en`, `auto`), `data-privacy-url`, `data-storage-key`, `data-theme` (`dark`, `light`, `auto`), ou avant le chargement avec `window.SC_COOKIE = { … }`.

## Sans Tailwind

```css
@import '@switchcompagnie/design';
```

Ou directement depuis un CDN :

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/SwitchCompagnie/SwitchCompagnie-Design@v1.1.1/index.css">
```

## Images

```blade
<img src="{{ Vite::asset('node_modules/@switchcompagnie/design/images/logo.png') }}" alt="Switch Compagnie">
```

Fichiers disponibles : `logo.png`, `logo-grey.png`, `og.png`, `placeholder-avatar.svg`, `placeholder-image.svg`.

## Mise à jour

Le Storybook reste la source du CSS, des polices et des images ; Main-Web reste la source de `guard.js` et `cookie.js`. Après une modification du kit dans [SwitchCompagnie-Storybook](https://github.com/SwitchCompagnie/SwitchCompagnie-Storybook) :

```bash
npm run export:design
```

Puis, dans ce dépôt : changer la version de `package.json`, committer et pousser un tag `vX.Y.Z`. La publication sur npm se fait toute seule (secret `NPM_TOKEN`).

## Licence

Code CSS sous licence MIT. Polices sous SIL Open Font License 1.1 (`fonts/LICENSE.txt`). Le nom et les logos Switch Compagnie restent des marques de l'association.
