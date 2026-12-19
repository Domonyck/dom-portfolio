# Dominique’s portfolio

A single-page Astro portfolio with Tailwind CSS and a canvas illustration.

## Run locally

Use Node.js 22.23.4 or later. Run `npm ci` and then `npm run dev`. Open the local URL printed in the terminal. Run `npm run build` to generate `dist/` and `npm run preview` to check the production build.

## Edit the site

- `src/pages/index.astro` sets the section order.
- `src/layouts/Layout.astro` sets the page title, description, and favicon.
- `src/components/` contains the navigation, introduction, interactive sculpture, project list and cards, bio, skills, contact section, and footer.
- `src/styles/global.css` imports Tailwind and sets shared styles and responsive breakpoints.

To change the featured work, edit `Projects.astro`. Each card links to a repository under the Domonyck account. The card illustrations are stylized examples.
