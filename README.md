# Pangasinan Heritage Digital Showcase

**Project Title:** Pangasinan Heritage Digital Showcase
**Student Name:** Junielle Marinas
**Selected Framework:** Nuxt 3 (Vue 3), Static Site Generation with `nuxt generate`

**Live Website:**
https://devmarinas56-glitch.github.io/pangasinan-heritage/

A static (JAMstack) website promoting Pangasinan heritage sites such as the Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Spring.
It is built from an Atomic Design component library (atoms, molecules, organisms) and deployed to GitHub Pages.

## Pages
| Route | Purpose |
|---|---|
| `/` | Home: hero, stats, Heritage Grid with search and filters, call to action |
| `/about` | About the tourism office |
| `/contact` | Contact form with client-side validation |
| `/design-system` | Live preview of every atom, molecule and organism |

## Run locally
Requires Node.js 18.20+ (tested on Node 20 and 24).

```bash
npm install
npm run dev                # development server at http://localhost:3000
npm run generate           # static pages in .output/public
npx serve .output/public   # preview the static build
```

## Static Site Generation
`npm run generate` prerenders every route into plain HTML (`index.html`, `about/index.html`, `contact/index.html`, `design-system/index.html`)
plus hashed JS and CSS in `_nuxt/`. The routes are listed in `nuxt.config.ts` under `nitro.prerender.routes`, and the crawler also follows internal links.
No server is needed at runtime.

## Deployment (GitHub Pages)
Every push to `main` runs `.github/workflows/deploy.yml`:
1. `npm ci`
2. `npm run generate` with `NUXT_APP_BASE_URL=/<repo-name>/`, because project sites are served from a sub-folder
3. Upload `.output/public` and publish it with `actions/deploy-pages`

`public/.nojekyll` stops GitHub from running Jekyll, which would hide the `_nuxt/` folder.
The `useAsset()` composable adds the base URL to image and favicon paths. Links go through `NuxtLink`, which adds it automatically.

## Structure
```
assets/css/tokens.css      Design tokens (colors, type scale, spacing, radius, shadows)
assets/css/global.css      Reset, focus ring, skip link, .container
components/atoms/          BaseButton, BaseTypography, BaseIcon, BaseImage
components/molecules/      HeritageCard, SearchForm, NavItem
components/organisms/      HeritageGrid, HeaderNavigation
composables/useAsset.ts    Base-URL-aware asset paths
data/heritage-sites.ts     Site content (edit here to add or change sites)
pages/                     File-based routes
public/images/sites/       Lightweight SVG illustrations (0.5 to 0.8 KB each)
tools/                     Test scripts (axe WCAG audit, Lighthouse, screenshots)
```

Components are auto-imported with a level prefix (`<AtomBaseButton>`, `<MoleculeHeritageCard>`, `<OrganismHeritageGrid>`).

## Notes
- Visiting hours and ratings are sample content.
- Site images are original SVG illustrations, used instead of photos to keep pages light on 3G.
