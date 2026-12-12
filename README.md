# Shipal – Premium Website 2026

React 19 · Vite · Tailwind CSS 4 · Framer Motion · Lenis smooth scroll · Lucide · React Router 7 · Express API

Design: white backgrounds throughout, black headlines, Shipal logo-blue accents, Pexels videos.

All content comes from the live www.shipal.in website (see `src/data/site.js`, the single source of truth that the AI assistant also uses).

## Pages
| Route | Page |
|---|---|
| `/` | Home – hero, about, services, why choose us, global map, process, shipping guide, FAQ |
| `/about` | About Shipal |
| `/services` | All services + Shipping Guide |
| `/services/ocean-freight` · `air-freight` · `road-transport` · `customs-clearance` · `warehousing` | Five service pages (each with its own hero style and animated motif) |
| `/tariffs` | Local Tariffs & Surcharges |
| `/tracking` | Cargo Tracking (Reference No / Container No) |
| `/careers` | Careers + resume upload |
| `/quote` | Shipment Enquiry Form (all original fields, 4 steps) |
| `/contact` | Contact, offices, Google Maps, enquiry form |

Old shipal.in URLs (`/ocean-freight`, `/custom-clearance`, …) redirect to the new ones.

## Run locally
```bash
npm install
npm run media         # downloads all Pexels photos + videos → public/images & public/videos (run once)
cp .env.example server/.env   # then fill in keys (see below)
npm run server        # API on http://localhost:8787
npm run dev           # website on http://localhost:5173 (proxies /api to the server)
```

## Build & deploy
```bash
npm run build         # → dist/
npm run server        # serves dist/ + /api on one port (Node 18+)
```
Deploy on any Node host (VPS, Render, Railway, AWS Lightsail…). For static hosting (Netlify/Vercel/cPanel) deploy `dist/` and run `server/` separately, then set `VITE_API_BASE` to the API URL before building. Configure the host to serve `index.html` for all routes (SPA fallback).

## Credentials needed (server/.env – never in frontend code)
| Feature | Variables | Without them |
|---|---|---|
| **AI Logistics Assistant**, AI quote summary | `ANTHROPIC_API_KEY` (from console.anthropic.com), optional `AI_MODEL` | Assistant answers only from verified website FAQ and says so |
| **Quote, contact & careers email** | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `QUOTE_TO_EMAIL` | Form shows "not connected" + pre-filled email fallback (never a fake success) |
| **Live shipment tracking** | `TRACKING_PROVIDER`, `TRACKING_API_URL`, `TRACKING_API_KEY` + adapter in `server/tracking.js` | Tracking page explains live tracking isn't connected and offers email/phone |

Health check: `GET /api/health` → `{ ai, email, tracking }`.

## Images & videos
Photos and videos are from Pexels (IDs and page links in `src/data/media.js`). Photos are (free under the Pexels License). IDs and alt text live in `src/data/images.js`. `npm run media` stores local WebP copies and 1280px MP4 videos (1920 & 960 px) so the site never depends on hot-linked URLs; if a local copy is missing the site falls back to the Pexels CDN, then to a branded gradient.

## SEO
Unique title/description/canonical/OG/Twitter per page (React 19 metadata), JSON-LD (Organization, WebSite, LocalBusiness for the Mumbai office, Service, BreadcrumbList, FAQPage, ItemList), `public/sitemap.xml`, `public/robots.txt`, semantic headings, breadcrumbs, alt text. For best indexing, consider pre-rendering (e.g. `vite-react-ssg`) or hosting on a platform with SSR.

## Please verify with Shipal
- Chennai second number is shown exactly as on the current site: `+9384197139` (likely `+91 9384197139`).
- Social media links are not included – add them to the footer when official profiles are supplied.
