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

The static output is generated in the `dist/` directory and can be deployed to any static host, VPS (Apache/Nginx), or Laravel/Inertia frontend pipeline.

## Customization Guide

- **Brand Colors & Typography**: Edit CSS custom properties in `src/styles/tokens.css`.
- **Summit Countdown Target Date**: Update `TARGET_DATE` in `src/components/Hero.jsx`.
- **YouTube Podcast Episodes**: Replace the placeholder `youtubeId` values in `src/data/podcast.js` with your official SAFIERR YouTube video IDs.
- **App Store & Google Play URLs**: Update the `href` links in `src/components/MobileApp.jsx`.
- **Recommendations & Milestones**: Add or update items and milestone percentages in `src/data/recommendations.js`.
