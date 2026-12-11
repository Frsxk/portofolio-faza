# Muhammad Faza Al-Banna’s portfolio

My portfolio brings together my Information Systems studies at the University of Indonesia, projects, and contact details. It uses React, TypeScript, Vite, and Material 3 Expressive. [Visit the portfolio](https://faza-al-banna.netlify.app/).

## Local development

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check and create the production site in `dist/`. Run `npm run preview` to serve that build locally. Netlify uses the build settings and section redirects in `netlify.toml`.

## Updating the portfolio

Edit [the portfolio data](src/app/data.ts) to update the profile, experience timeline, projects, toolbox, or color swatches. The same file holds the CV, social links, and FormSubmit endpoint.

To refresh a project screenshot, replace its WebP in [the project images folder](src/assets/projects/) and update the entry’s `screenshot.alt` to describe the new screen. The card and detail view share the image. Each project can link to a live site and any public repositories, with separate labels for the frontend and API when appropriate.

Page metadata is in `index.html`. The Material 3 Expressive components and their license and attribution are in `src/m3e/`.
