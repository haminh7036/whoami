# whoami

Personal portfolio website built with Vue 3, Vite, and Tailwind CSS.

Live site: [mingdev.io.vn](https://mingdev.io.vn/)

## Tech Stack

- Framework: Vue 3 (Composition API)
- Build Tool: Vite 8
- Styling: Tailwind CSS v4
- Icons: `@lucide/vue`
- Package Manager: pnpm
- Code Quality: ESLint + Prettier
- E2E Testing: Playwright

## Features

- Single-page vertical editorial layout with five sections (`Overview`, `Experience`, `Projects`, `Stack`, `Contact`)
- Sticky navigation bar with URL hash sync and active-section tracking via `IntersectionObserver`
- Keyboard navigation: `1`–`5` jump to sections, `gg` scrolls to top, `G` jumps to bottom
- Project category filtering with an active detail view
- Light and dark themes defaulting to `light` and persisted in `localStorage` (`whoami_theme`)
- Copy-to-clipboard email buttons with `aria-live` status announcements and `mailto:` links
- Floating back-to-top button shown past `400px` scroll and hidden when the footer enters the viewport
- Print rules hiding non-printable controls and reduced-motion handling via `prefers-reduced-motion`

## Project Structure

```text
.
├── public/                 # Static assets (avatar.webp, favicon.svg)
├── src/
│   ├── components/         # Section and layout Vue components (incl. icons/)
│   ├── composables/        # Shared logic (useI18n, useNavigation, useTheme)
│   ├── data/               # Profile metadata and links
│   ├── i18n/               # Text content and section copy
│   ├── App.vue             # Root application component
│   ├── base.css            # Base resets and reduced-motion rules
│   ├── main.js             # Application entry point
│   ├── style.css           # Tailwind CSS entry and component/print styles
│   └── tokens.css          # Light/dark color, typography, spacing, and z-index tokens
├── tests/
│   └── ui-ux.spec.js       # Playwright E2E tests
├── index.html              # HTML entry point and meta tags
├── eslint.config.js        # ESLint configuration
├── playwright.config.js    # Playwright configuration
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js (`^20.19.0` or `>=22.12.0`, required by Vite 8)
- pnpm (`11.x`, pinned to `11.22.0` via `packageManager` in `package.json`)

### Installation & Commands

```bash
# Clone the repository
git clone git@github.com:haminh7036/whoami.git
cd whoami

# Install dependencies
pnpm install

# Start local development server
pnpm dev

# Run linter and formatter
pnpm check

# Build for production
pnpm build

# Preview the production build locally
pnpm preview

# Run Playwright E2E tests
pnpm test:e2e
```

## License

This project is licensed under the [MIT License](LICENSE).
