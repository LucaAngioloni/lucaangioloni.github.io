# My Personal Website

Visit it at [https://lucaangioloni.github.io](https://lucaangioloni.github.io)

A static site built with plain HTML, CSS and JavaScript, with WebGL layers in
the hero and contact sections. The CSS is compiled with PostCSS and Tailwind's base
reset; the page itself uses a hand-written design system.

## Usage

Install dependencies:

```bash
npm i
```

### Build

```bash
npm run build
```

The deployable site is written to `_site/`, including the compiled CSS, images,
JavaScript and the WebGL effect runtime.

### Dev

Watch the CSS in one terminal:

```bash
npm run dev:css
```

and serve the repository root in another:

```bash
npm run serve
```

Open [http://localhost:4173](http://localhost:4173).

## Deploy

Pushing to `master` runs `.github/workflows/deploy-pages.yml`: it installs
dependencies, builds `_site/`, and publishes that folder to the `gh-pages`
branch with the GitHub Pages deploy action.
