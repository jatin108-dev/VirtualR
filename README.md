# VirtualR Landing Page

VirtualR is a single-page marketing experience for a fictional VR development toolkit. The layout highlights a hero module with autoplaying showcase videos, a rich feature set, workflow checklist, pricing tiers, testimonials, and a resource-focused footer so you can demo a polished marketing surface without wiring up an API.

## Key features

- **Modern hero** with gradient CTA buttons, looping video previews, and a succinct value proposition for VirtualR build tools for developers.
- **Feature grid** driven by `src/constants/index.jsx`, combining Lucide icons with short descriptions of drag-and-drop editing, analytics, collaboration, and compatibility highlights.
- **Workflow checklist** with imagery and reusable copy blocks that spotlight the benefits of the build process.
- **Pricing cards** that compare Free, Pro, and Enterprise tiers and nudge conversions with a highlighted **Most Popular** badge on the pro tier.
- **Testimonials and footer** sections that reuse shared data for social proof and persistent navigation links.
- **Responsive navigation** with sticky menus, a mobile drawer, and CTA buttons for signing in or creating an account.

## Tech stack

- React 19 with StrictMode entry point in `src/main.jsx`.
- Vite via the `rolldown-vite@7.2.5` fork (see the `overrides` entry in `package.json`).
- Tailwind CSS 4 imported directly in `src/index.css` and applied through utility classes in each section component.
- Lucide React icons for consistent glyphs in features, workflow, pricing, testimonials, and navigation.

## Getting started

1. Install dependencies.
   ```bash
   npm install
   ```
2. Run the dev server (defaults to `http://localhost:5173`).
   ```bash
   npm run dev
   ```
3. Lint the source tree.
   ```bash
   npm run lint
   ```
4. Create a production build.
   ```bash
   npm run build
   ```
5. Preview the production build locally.
   ```bash
   npm run preview
   ```

> Node.js 18 or newer is recommended because Vite and the latest React tooling rely on modern ESM support.

## Project structure highlights

- `src/App.jsx` imports the navbar, hero, feature, workflow, pricing, testimonial, and footer components and arranges them inside a centered container.
- `src/Components/*` holds each section as a self-contained React component styled with Tailwind utilities.
- `src/constants/index.jsx` centralizes navigation links, feature copy, testimonials, pricing options, and footer links so content updates do not require JSX changes.
- `src/assets` stores the hero videos (`video1.mp4`, `video2.mp4`), workflow image (`code.jpg`), logo, and testimonial profile pictures.
- `public/index.html` is the Vite entry template that hosts the React root element.

## Customization tips

1. Swap the hero videos and workflow image inside `src/assets` to showcase your own demos.
2. Edit the `navItems`, `features`, `checklistItems`, `pricingOptions`, and other arrays in `src/constants/index.jsx` to refresh messaging without touching the layout.
3. Tailwind classes live directly on the JSX elements, so adjust spacing, gradients, or typography there to fine-tune the visual language.
4. Insert new sections by importing them in `src/App.jsx` and applying Tailwind utilities for consistency.

## Deployment

- Production-ready files land in `dist/`. Deploy them to any static host (Netlify, Vercel, Surge, etc.).
- If you add routing later, configure your host to rewrite navigation requests to `index.html` so React can handle them in the browser.

## Suggested next steps

1. Hook up a real authentication flow for the sign-in and account buttons.
2. Replace placeholder copy in `src/constants/index.jsx` with product-specific messaging and testimonials.
3. Add unit or visual regression tests if this layout will serve multiple campaigns or versions.
