# Portfolio development

- Keep topics, dialogue, skills and project data in `src/game/sections.ts`. Render shared articles in Topic.astro and keep interaction state in Portfolio.tsx. Keep the icon map and active article CSS in sync with IDs.
- Use Space Grotesk on charcoal and white. Limit Pixelify Sans to the battle. Keep orbit lines subtle and use inversion for selected controls.
- Export four transparent 32 × 32 frames in a 128 × 32 strip with black, #606060, #C0C0C0 and white. Keep the first frame readable without animation.
- Preview by click, tap or arrow. Confirm only the armed topic. Increment the turn exactly once and cancel stale dialogue timers.
- Keep game, expanded and overview modes mutually exclusive. Escape collapses details. Back restores focus, topic and turn. Keep overview linear and tab-free.
- Run `npm run build`. Check the production preview at 1440 and 390 px with keyboard, mouse, touch and reduced motion. Check all topics, dialogue skips, expansion, focus return, asset loading and horizontal overflow.
