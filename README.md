# Dominique’s portfolio

A single-page Astro and Tailwind portfolio. Pick a topic by mouse, touch or the arrow keys and Enter. The side arrow switches between the split view and reading view. Escape restores the game. The bottom arrow jumps to the tabbed overview.

## Local development

Use Node.js 22.23.4 or later. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` to check the production build.

## Editing

- `src/pages/index.astro` arranges the panels and overview. The earlier portfolio components in `src/components/` are kept for reference.
- `src/game/sections.ts` holds topics, dialogue responses, skills and projects. Change the empty certificate and experience summaries here.
- `src/game/Topic.astro` renders both the full and compact versions. `Battle.astro` renders the scene and menu.
- `src/game/controls.ts` handles input and local state. No animation loop or audio runs.
- `src/styles/global.css` contains both the shared styling and scene positions.

## Replace the temporary art

Export PNGs into `public/game/` with these exact filenames. All sizes are source pixels at 1×.

| File | Canvas | Notes |
| --- | --- | --- |
| meadow.png | 320 × 200 | Opaque, no characters or UI. Put the far character's ground at about y=154. |
| dominique.png | 384 × 96 | Four transparent 96 × 96 cells, facing left toward the viewer. |
| visitor.png | 384 × 96 | Four transparent 96 × 96 cells, viewed from behind, facing right. Lower legs are cropped by the scene. |
| portrait.png | 96 × 96 | Transparent head and shoulders, cropped to a circle on the page. |

In Aseprite start each character at 96 × 96, centered horizontally with the feet around y=92. Keep the same anchor for every frame. Export a horizontal strip with four columns, no padding, no trimming and no gaps. Put the resting pose first. The other three temporary frames are small position variations for checking alignment. Only frame one is displayed. To check an individual frame manually set the sprite background-position-x to 0%, 33.333%, 66.667% or 100% in the browser inspector.

Pixelify Sans and Space Grotesk are served locally. Their licenses are included alongside the fonts.
