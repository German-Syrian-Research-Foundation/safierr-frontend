# SAFIERR Web Portal (React + Vite)

A modular, formal academic and policy-institute frontend built with **React 18** and **Vite** for **SAFIERR** (*Syrian Academic Forum for Innovation, Education, Research and Reform*).

## Key Features

- **Institutional Branding**: Uses the exact SAFIERR emblem palette (`#12154A` Deep Navy, `#0099DC` Cerulean, `#F7941D` Amber) with a clean, flat editorial layout (zero gradients or decorative blurs) and a standalone `<SafierrLogo />` SVG component.
- **Core Forum Sections**: Sticky navigation with mobile drawer, Hero with live Summit Countdown, About & Impact Metrics, Six Strategic Pillars (`01–06`) with Policy Brief modals, Tabbed Conference Program (`SAFIERR-TECH`, `SAFIERR 2025`, `SAFIERR-REEF`) with Official Reports sidebar, and Keynote Speakers directory.
- **Recommendations Progress Tracker**: Category-filterable reform recommendations with horizontal progress bars and clickable milestone nodes displaying dates, verification statuses, and working-group notes.
- **SAFIERR Podcast**: Embedded YouTube video player paired with an interactive episode playlist.
- **SAFIERR Academy**: Category-filterable workshops, fellowships, competitions, and policy labs with an interactive registration modal.
- **SAFIERR Mobile App**: Interactive companion app preview (`Schedule`, `Pass`, `Alerts`) alongside direct Apple App Store and Google Play links.

## Project Structure

```text
safierr-portal/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx                  # Entry point & global stylesheet imports
    ├── App.jsx                   # Root page layout assembling all sections
    ├── components/               # Modular, section-based React components
    │   ├── SafierrLogo.jsx       # Clean SVG logo mark (no background/text)
    │   ├── Modal.jsx             # Accessible reusable modal dialog
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── Pillars.jsx
    │   ├── Program.jsx
    │   ├── Speakers.jsx
    │   ├── Recommendations.jsx
    │   ├── Podcast.jsx
    │   ├── Academy.jsx
    │   ├── MobileApp.jsx
    │   └── Footer.jsx
    ├── data/                     # Structured content separated from UI
    │   ├── navigation.js
    │   ├── pillars.js
    │   ├── program.js
    │   ├── speakers.js
    │   ├── recommendations.js
    │   ├── podcast.js
    │   └── academy.js
    └── styles/                   # Design tokens & component-scoped CSS
        ├── tokens.css            # Brand colors, typography, spacing variables
        ├── global.css            # Base reset, container, buttons, filter bar
        ├── Header.css
        ├── Hero.css
        ├── About.css
        ├── Pillars.css
        ├── Program.css
        ├── Speakers.css
        ├── Recommendations.css
        ├── Podcast.css
        ├── Academy.css
        ├── MobileApp.css
        ├── Modal.css
        └── Footer.css
```

## Prerequisites

- **Node.js** `v18.0.0` or higher (LTS recommended)
- **npm** `v9+` (or `pnpm` / `yarn`)

## Setup & Installation

1. **Extract the project archive** and navigate into the folder:
   ```bash
   cd safierr-portal
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`.

## Production Build

To compile and bundle the application for deployment:

```bash
npm run build
```

Preview the production build locally before deploying:

```bash
npm run preview
```

The static output is generated in the `dist/` directory. See [Deployment](#deployment) for how it is shipped.

## Deployment

The portal is deployed in two ways from the same `main` branch:

| Target | Workflow | Base path |
|---|---|---|
| GitHub Pages | `.github/workflows/deploy.yml` | `/safierr-frontend/` (default) |
| Docker image on GHCR (DSFG VPS) | `.github/workflows/docker.yml` | `/` |

The Vite `base` path is set at build time via the `VITE_BASE` environment variable (see `vite.config.js`). If unset, it defaults to `/safierr-frontend/` for GitHub Pages.

### Docker

The `Dockerfile` is a multi-stage build:

1. **Build stage** (`node:20-alpine`): `npm ci` + `npm run build` with `VITE_BASE=/`
2. **Serve stage** (`nginx:1.27-alpine`): serves `dist/` using `deploy/nginx.conf` (SPA fallback to `index.html`, long-term caching for hashed `/assets/`, no-cache for `index.html`, gzip)

Build and run locally:

```bash
docker build -t safierr-frontend .
docker run --rm -p 8080:80 safierr-frontend
```

Then open `http://localhost:8080`.

### Container image (CI)

On every push to `main` (and on `v*` tags), GitHub Actions builds the image and pushes it to the private GitHub Container Registry:

```
ghcr.io/german-syrian-research-foundation/safierr-frontend
```

Tags: `latest` (main branch), short commit SHA (e.g. `sha-bee845a`), and semver for `v*` tags (e.g. `1.2.0`).

**To release a change:** merge to `main`. No manual build is needed.

### Production (DSFG VPS)

The production server pulls the image and runs it with `deploy/docker-compose.yml`:

- No ports are published. The container joins the external `caddy_default` Docker network.
- The shared Caddy reverse proxy routes the public domain to `safierr-frontend:80` and handles HTTPS.
- The VPS authenticates to GHCR with a read-only token (`read:packages`), so the package stays private.

Update on the server:

```bash
cd /opt/safierr-frontend && docker compose pull && docker compose up -d
```

> **Note for contributors:** don't hardcode absolute asset paths like `/safierr-frontend/...` in code. Use relative imports or `import.meta.env.BASE_URL`, so the site works under both base paths.

## Customization Guide

- **Brand Colors & Typography**: Edit CSS custom properties in `src/styles/tokens.css`.
- **Summit Countdown Target Date**: Update `TARGET_DATE` in `src/components/Hero.jsx`.
- **YouTube Podcast Episodes**: Replace the placeholder `youtubeId` values in `src/data/podcast.js` with your official SAFIERR YouTube video IDs.
- **App Store & Google Play URLs**: Update the `href` links in `src/components/MobileApp.jsx`.
- **Recommendations & Milestones**: Add or update items and milestone percentages in `src/data/recommendations.js`.
