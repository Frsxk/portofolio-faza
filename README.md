# Muhammad Faza Al-Banna’s portfolio

My portfolio brings together my Information Systems studies at the University of Indonesia, projects, and contact details. It uses React, TypeScript, Vite, and Material 3 Expressive. [Visit the portfolio](https://faza-al-banna.netlify.app/).

## Local development

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check and create the production site in `dist/`. Run `npm run preview` to serve that build locally. Netlify uses the build settings and section redirects in `netlify.toml`.

## Updating the portfolio

Edit `src/app/data.ts` to update the profile, CV, photos, social links, experience, projects, toolbox, or color swatches. Each project can include a live site and a public repository. The contact form posts to the FormSubmit endpoint in the same file.

Page metadata is in `index.html`. The Material 3 Expressive components and their license and attribution are in `src/m3e/`.
