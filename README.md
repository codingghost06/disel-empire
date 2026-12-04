# Disel Empire Trading &co, website

Catalog and inquiry website for Disel Empire Trading &co, Shop number LG2, Badamibagh, Lahore.
Customers contact the shop by WhatsApp or phone. There is no checkout.

**Live site:** https://codingghost06.github.io/disel-empire/

## Tech
React + Vite, Tailwind CSS v4, React Router, Motion.

## Run it
```bash
npm install          # install dependencies (uses package-lock.json)
npm run dev          # start the dev server at http://localhost:5173
npm run build        # production build into dist/ (also writes dist/404.html)
npm run preview      # preview the production build locally
```

## Edit content (no code changes needed for most updates)
- `src/data/business.js`: shop name, address, phone, WhatsApp and map links.
- `src/data/catalog.js`: categories, brands, and brand intro text. Add a brand by adding an entry to the `brands` list.
- `public/images/`: artwork. Current images are **drawn illustrations**, not photos. To swap in photos, replace the file (keep the name or update the path in `catalog.js`) and update the alt text.
- `scripts/generate-images.py`: regenerates the illustrations (`python3 scripts/generate-images.py`).

## Deploy (GitHub Pages)
`npm run deploy` builds the site with the `/disel-empire/` base path and pushes `dist/` to the `gh-pages` branch.
GitHub Pages serves that branch (Settings → Pages → Source: Deploy from a branch → `gh-pages` / root).
The build copies `index.html` to `404.html`, so direct links and refreshes work.

For any other static host:
1. Build with `npm run build`. Serve the `dist/` folder.
2. Set the base path to `/` (default) or your sub-folder, using `VITE_BASE` at build time.
3. Configure SPA fallback: send unknown paths to `index.html`. On GitHub Pages this is done by `dist/404.html`, a copy of `index.html`. Netlify and Vercel use a `_redirects` or `vercel.json` rewrite of `/* /index.html 200`.

## Notes
- No prices, stock, specifications, warranties or testimonials are shown. Copy says "Contact us for availability."
- The floating WhatsApp button is on every page.
