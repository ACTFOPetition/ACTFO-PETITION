# ACTFO

ACTFO is the frontend for America, Chill the Fuck Out, an international petition.

## Architecture

- `src/routes/` contains the TanStack Start file routes for Home, Sign the Petition, Global Support, and About. The root document defines the sharing metadata and mounts the site frame.
- `src/components/` contains the shared navigation, footer, Earth artwork, progress meter, and secondary page layout.
- `src/data/site.ts` contains campaign copy used in metadata and the current signature count and goal. Both progress displays read the same values.
- `src/styles.css` contains the responsive layouts, typography, and color tokens. Fonts and their licenses live in `public/fonts/`. The Earth source and local poster are in `public/img/`.

## Conventions

Use TanStack Router links for page navigation and CSS custom properties for theme colors. Keep the homepage copy to the headline, subtitle, progress, petition action, and footer. Place campaign context on About.

The signing form is a client-side preview with native field validation and transient feedback. Its inputs have no submission names, and the preview clears them after submission. The signature count is static.

Use Netlify Image CDN for responsive Earth images. The cropped appearance is set in CSS so the same artwork can be used at different viewport sizes. The small local poster provides the image when the CDN is unavailable.

Use Node 24 and pnpm. Vite generates the route tree from the route files, and the Netlify adapter provides the deploy output.
