# Juno Hartley portfolio (placeholder)

A single-page portfolio in the style of Material 3 Expressive, built with
[shadcn-m3e](https://github.com/Crysta1221/shadcn-m3e) components and [Motion](https://motion.dev).

## Run it

```bash
npm install --legacy-peer-deps
npm run dev           # http://localhost:5173
npm run build         # dist/
npm run build:single  # dist-single/index.html, everything inlined in one file
```

## Make it yours

- All copy, roles, projects, skills and color swatches live in `src/app/data.ts`.
- Sections: `src/app/hero.tsx`, `about.tsx` (with experience), `projects.tsx` (with the toolbox), `contact.tsx`, and the floating `nav.tsx`.
- Hero photos: replace `src/assets/portrait-professional.svg` and `portrait-casual.svg` with your own images (3:4 works best) and update the imports and alt text in `data.ts`.
- Social buttons use each platform's own color and its Simple Icons logo. To add a platform, run `npm run brands -- linkedin github instagram discord <new>` and add an entry to `person.socials`.
- The contact form posts to the FormSubmit endpoint configured in `src/app/data.ts`.
- Need another icon? Run `npm run icons -- <names…>` with every Material Symbols name the app uses, since the script rewrites the icon file each time. Today's list:
  `home person work mail dark-mode light-mode palette close arrow-outward arrow-downward content-copy check send location-on schedule add remove expand-more north-east brush animation terminal bolt waving-hand pan-tool touch-app keyboard-arrow-up`

## What is where

- `src/m3e/` is the shadcn-m3e source (MIT, see `src/m3e/LICENSE` and `NOTICE`), copied the way `shadcn add` would.
- `DESIGN.md` has the design notes: tokens, layout and the ideas behind the motion.
