# Field & Stream · Bighorn River fishing map (demo)

A clickable, responsive web demo of the F&S location-based fishing map, built from the
journey v3 screens in Figma (Desktop 1440 / Tablet 768 / Mobile 390).

**Live preview:** https://jonjurgs.github.io/F-S-demo/

## The journey

| Stage | Route | What to try |
| --- | --- | --- |
| 1 · Arrive | `#/` | Article "The Godfather of Montana's Bighorn River" with the **Fishing Bighorn?** map teaser → **Explore now** |
| 1 · Arrive (member) | `#/profile`, `#/email` | My Fishing Outings with a draft outing; opt-in member email update |
| 2 · Explore the map | `#/map` | Real interactive map of the Bighorn (Afterbay → 13 Mile). Click numbered pins / cards for member outings, dark pins for gear (affiliate links to Bass Pro Shops) and guides & lodging, the blue pin for the related F&S article. Filters on the left (chips on tablet/mobile), Search Places, card rail |
| 3 · Member's outing | `#/outing/float-to-13-mile` | Mike Delgado's trip page with Photos / Transportation / Guides & Lodging / Gear / Access & Permits tabs, Follow, **Use this Outing** |
| 4 · Create my outing | `#/create/1` … `#/create/9` | As a guest, **Plan An Outing** or **Use this Outing** opens the Join F&S PLUS modal (any email works). Then steps 1–9 with a live "Preview on the map" card, **Post outing** → back on the map with +150 pts, then `#/email/followers` |

A **Demo guide** button (bottom right) jumps to any screen, switches between guest and member, and resets the demo.
Demo state lives in `sessionStorage`, so a new tab starts fresh.

## Data

- River centerline and access/ramp locations come from OpenStreetMap (© OpenStreetMap contributors, ODbL). Basemap tiles: CARTO Voyager.
- Members (Alex Robinson, Jess Tran, Mike Delgado, Sarah Kline), outings, Afterbay Angler Lodge, Fort Smith Fly Co. and Riverside Café & Store are fictional.
- Photos are the AI-generated images from the Figma file's Assets page. Gear links go to Bass Pro Shops search pages as stand-ins for affiliate links.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

Stack: Vite, React 19, TypeScript, React Router (hash routes so it runs on any static host), Leaflet / react-leaflet.
Design tokens (colors, type, breakpoints) are in `src/styles/tokens.css` and mirror the Figma variables.
Pushing to `main` deploys `dist/` to the `gh-pages` branch via `.github/workflows/pages.yml`.
