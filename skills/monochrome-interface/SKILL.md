---
name: monochrome-interface
description: Use when designing or reviewing grayscale web interfaces with strong typography, accessible controls and optional shadcn components.
---
# Monochrome interface

1. Define tokens for canvas, surface, text, muted text, divider and focus. Start with #1A1A1A and white. Check contrast on the final backgrounds. Aim for 4.5 to 1 for normal text and 3 to 1 for large text and meaningful controls.
2. Use a geometric sans for reading and a display face only for short accents. Limit paragraph width to roughly 65 characters. Scale headings and spacing for narrow screens.
3. Show selection with inversion and a label. Give keyboard focus a separate visible outline. Use at least 44 px targets with 8 px gaps where possible.
4. Inspect components.json, aliases and the CSS entry before using shadcn. Reuse existing primitives. Add only needed components with the project package manager and review generated diffs. Map semantic colors to local tokens and check focus and disabled states.
5. Keep transitions short. Under prefers-reduced-motion, show final states immediately. Test production output at phone and desktop widths, including zoom and keyboard traversal.
