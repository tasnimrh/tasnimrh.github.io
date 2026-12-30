# tasnimrh.github.io

Portfolio site for Tasnim Hassan. Built with Astro, deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Updating it

- Name, contact links and search description: `src/data/site.ts`
- Work experience, education and coursework: `src/data/career.ts`
- Home page text, leadership, tools and certifications: `src/pages/index.astro`
- The moving picture: `src/scripts/home.js` (hospital prices in `src/data/hospital-prices.json`)
- Case studies: `src/data/projects.ts`
- Resume: replace `public/Tasnim_Hassan_Resume.pdf` (keep the phone number off the public copy)

The review-budget chart reads `src/data/olist-curve.json`, recomputed from the locked final model in notebook 05 of the Olist project.

## Run locally

```
npm install
npm run dev
```
