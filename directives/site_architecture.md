# Directive: SlabReserve Landing Site Architecture

## Overview
SlabReserve is a B2B exchange platform for graded trading cards. The current front-end is a static marketing site with 5 pages.

## Tech Stack
- **HTML/CSS/JS** — Vanilla, no frameworks
- **Typography** — Inter (Google Fonts)
- **Design System** — Dark mode, frosted glass, institutional aesthetic
- **Server** — `python3 -m http.server 8081` for local dev

## Design Tokens (in styles.css :root)
| Token | Value | Purpose |
|-------|-------|---------|
| `--color-bg` | `#1B2A4A` | Primary background |
| `--color-bg-deep` | `#0F1D36` | Deeper navy |
| `--color-text` | `#F5F5F7` | Primary text (off-white) |
| `--color-blue` | `#2E75B6` | Accent/CTA blue |
| `--color-silver` | `#C0C0C0` | Secondary accent |

## Pages

### index.html (Homepage)
- Vault door opening animation (homepage only, ~1.7s total)
- Hero: "The Official B2B Exchange for Graded Cards"
- Built for Wholesalers — 3 frosted glass feature cards
- Sell with Ease — 3 buyer dashboard cards with progress bars
- Final CTA — "Ready to scale your business?"
- Footer

### buy.html
- Hero: "Unlock Buying With Confidence"
- 3 feature cards (Define Criteria, QC Guaranteed, Scale Effortlessly)
- Contact Us button (mailto:contact@slabreserve.com)

### about.html
- Hero: "About SlabReserve"
- Our Mission, The Problem We Solve (3 cards), Our Vision

### team.html
- Hero: "The Team Behind SlabReserve"
- 3 team cards (Pavan, Varun, Haakon) with photo placeholders

### inventory.html
- Placeholder page: "Live inventory browser coming soon."

## Key Components (styles.css)
- `.nav` — Fixed frosted glass nav bar with "EST. 2026" badge, mobile menu
- `.glass-card` — Standard frosted glass card component
- `.buyer-card` — Dashboard-style card with header, tags, progress bars
- `.vault-overlay` — Homepage-only door animation (CSS keyframes + JS orchestration)
- `.animate-in` / `.animate-on-scroll` — Entrance animations (IntersectionObserver)

## JavaScript (main.js)
- `initNavScroll()` — Adds `.scrolled` class on scroll
- `initMobileMenu()` — Toggle hamburger menu
- `initHeroAnimations()` — Staggered fade-in for hero elements
- `initScrollAnimations()` — IntersectionObserver for scroll-triggered reveals
- `initVaultAnimation()` — Homepage vault door sequence (0.8s hold → 0.9s slide → cleanup)

## Design Constraints
- No stock images, icons, or decorative illustrations
- Institutional, data-driven aesthetic — not playful
- All interactive elements must have unique IDs
- Blue accent glow for vault animation (AI tech startup feel)

## Known Considerations
- Browser caching is aggressive; use **Cmd+Shift+R** (hard refresh) to test CSS/JS changes
- The vault animation only fires on pages that have `#vault-overlay` in the DOM
- `TradingFloor.jsx` exists in root — this is a separate React component, not part of the static site

## Future Work
- Connect CTAs to backend/CRM
- Replace team photo placeholders with real images
- Build actual inventory browser on inventory.html
- Deploy to production (Vercel/Netlify/AWS S3)
