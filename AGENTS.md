# Portfolio development

- Keep content, dialogue and command order in src/game/sections.ts. Use Topic.astro for both views and Portfolio.tsx for interaction state. Match active article CSS to topic IDs.
- Use Space Grotesk on charcoal and white. Reserve Pixelify Sans for the battle. Keep orbit lines subtle and use inversion for selected controls.
- Export four transparent 32 × 32 frames in a 128 × 32 strip with black, #606060, #C0C0C0 and white. Keep frame one readable without motion.
- Keep the stage at 100dvh. Stack panels on phones. Expand only from the left-edge seam button. Escape collapses. Keep the bottom chevron centered. Isolate #details scrolling from overview wheel and swipe handlers.
- Keep the two-column RPG menu unboxed with one moving » cursor. Click, tap or arrow to preview. Only confirm the armed topic. Increment turns once and cancel stale dialogue timers.
- Keep game, expanded and linear overview views mutually exclusive. Back restores focus, topic and turn. Inactive surfaces must be inert.
- Follow emil-design-eng motion principles. Transition transform, opacity or clip-path with a short custom ease-out. Keep input interruptible and remove motion under prefers-reduced-motion.
- Run npm run build. Inspect production at 1440×900 and 390×844 using mouse, keyboard, touch and reduced motion. Test entry, every topic, skips, cursor, rapid reversals, Escape, wheel threshold, scroll isolation, focus restoration, assets and overflow.

## Reusable guidance for future projects

Consider promoting these patterns globally after reuse. Keep navigation gestures outside nested scrollers, suppress momentum during a view change, and derive reversible motion from one mode value. Use inert during transitions so focus cannot enter offscreen views.
