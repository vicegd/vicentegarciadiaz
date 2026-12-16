# vicentegarciadiaz

Personal website of Vicente García Díaz, Full Professor at the University of Oviedo, available in English, Spanish, and Asturian.

**[vicentegarciadiaz.com](https://vicentegarciadiaz.com)**

## Editing content

Each page has one file per language under `src/pages/`:

| | English | Spanish | Asturian |
| --- | --- | --- | --- |
| About | `index.astro` | `es/acerca.astro` | `ast/index.astro` |
| Research | `research.md` | `es/investigacion.md` | `ast/investigacion.md` |
| Teaching | `teaching.md` | `es/docencia.md` | `ast/docencia.md` |
| Contact | `contact.astro` | `es/contacto.astro` | `ast/contautu.astro` |

The navigation menu, profiles, structured data, and form labels live in `src/site.mjs`; styles in `src/styles/site.css`; images in `public/img/`.

## Publishing

Every push to `main` publishes the site to GitHub Pages. To preview locally:

```bash
npm install
npm run dev
```

Built with [Astro](https://astro.build). The contact form is powered by [Web3Forms](https://web3forms.com).

© Vicente García Díaz. All rights reserved ([details](LICENSE)).
