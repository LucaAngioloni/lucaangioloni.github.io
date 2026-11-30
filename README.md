# My Personal Website

Visit it at [https://lucaangioloni.github.io](https://lucaangioloni.github.io)

A statically rendered site built with [Astro](https://astro.build), with WebGL
layers in the hero and contact sections. Pages are prerendered to plain HTML at
build time; the design system is hand-written CSS compiled through PostCSS and
Tailwind's base reset, and the WebGL runtime is served as-is from `public/`.

## Project layout

```
src/
  components/   reusable .astro components (Header, WorkCard, AccordionItem, …)
  data/         site content and metadata as typed data
  layouts/      Base.astro: <head>, theme bootstrap, global styles, scripts
  pages/        file-based routes (index.astro)
  styles/       main.css (Tailwind directives + design tokens)
public/
  assets/effects/  WebGL effect kit and effect modules
  imgs/            images, icons and manifest
  js/              app.js (page behavior) and effects.js (WebGL mounting)
```

## Usage

Install dependencies:

```bash
npm i
```

### Dev

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321). Astro provides hot module
reload for the components, styles and page scripts.

### Build

```bash
npm run build
```

The deployable static site is written to `dist/`, including the compiled and
hashed CSS, prerendered HTML, images and the WebGL effect runtime.

Preview the production build locally with `npm run preview`.

### Lint

```bash
npm run lint
```

## Deploy

Pushing to `master` runs `.github/workflows/deploy-pages.yml`: it installs
dependencies, runs `npm run build`, and publishes the `dist/` folder to the
`gh-pages` branch with the GitHub Pages deploy action.
