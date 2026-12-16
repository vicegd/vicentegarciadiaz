# vicentegarciadiaz.com

Web personal de Vicente García Díaz, en inglés y español. Hecha con [Astro](https://astro.build) y publicada en GitHub Pages: cada `push` a `main` la despliega.

## Dónde está cada cosa

| Página | Inglés | Español |
| --- | --- | --- |
| Sobre mí | `src/pages/index.astro` | `src/pages/es/acerca.astro` |
| Investigación | `src/pages/research.md` | `src/pages/es/investigacion.md` |
| Docencia | `src/pages/teaching.md` | `src/pages/es/docencia.md` |
| Contacto | `src/pages/contact.astro` | `src/pages/es/contacto.astro` |

- Menú y textos comunes: `src/site.mjs`
- Diseño: `src/styles/site.css`
- Imágenes: `public/img/`

## Verla en local

```bash
npm install
npm run dev
```
