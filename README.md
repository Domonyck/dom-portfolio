# Dominique’s portfolio

Astro 7 renders the six portfolio sections from one shared template. A React island manages the battle and reading modes. Tailwind v4 runs through Vite.

## Run locally

Use Node 22.23.4 or later. Run `npm ci`, then `npm run dev`. Check the static site with `npm run build` and `npm run preview`.

## Controls

- Click or tap once to preview. Select the same option again to confirm. Arrow keys preview, Enter confirms. With no preview, press Enter twice on a focused option.
- Click a dialogue line to advance it. Space advances dialogue from a focused topic during an exchange.
- Expand the details panel for reading. Escape restores the split view.
- Click the bottom arrow or scroll down over the battle to see all sections. Scrolling inside the details panel stays local. Back to game restores your topic and turn count.

## Editing

Edit content and dialogue in `src/game/sections.ts`. The shared article template lives in `Topic.astro`. Keep the command order in `sections.ts` and active article selectors in `src/styles/global.css` aligned with topic IDs. Earlier components and PNG artwork are unused.

## Aseprite exports

Draw each frame on a transparent 32 × 32 canvas. Use only #000000, #606060, #C0C0C0 and #FFFFFF. Keep outlines one pixel wide and reuse the baseline across all frames. Face Dominique toward the lower left and the visitor toward the upper right.

Export four frames horizontally at 1× with no padding, trim or gutters. Each sheet measures 128 × 32. Frame one must work as a still for reduced motion. Export the portrait at 32 × 32.

The active files are `public/game/dominique.svg`, `visitor.svg` and `portrait.svg`. For PNG exports, use the same base names and change the two background URLs in global.css and the portrait URL in Portfolio.tsx. Keep pixelated rendering and a background width of 400%. The white arena uses CSS.

## Reusable guidance

The two folders under `skills/` are portable Codex skills. They are local to this checkout. Suggested global AGENTS.md guidance follows.

- Pass static Astro content through an island slot and test its visibility after hydration.
- With Tailwind v4, inspect computed display for hidden flex and grid containers in the production build.
- Check aliases, CSS entry points and existing primitives before adding shadcn components. Keep native controls for straightforward interactions.
