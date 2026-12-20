---
name: preview-confirm-navigation
description: Use when implementing two-step choices with mouse, keyboard and touch, or switching between interactive and full reading views.
---
# Preview and confirm

- Store the armed choice separately from the committed choice. Preview changes only the prompt and visible selection. Selecting a different option replaces the preview.
- Use native buttons. Handle activation once via click across input devices. Arrow navigation moves focus and arms a choice. Enter confirms an armed choice. Ignore key repeats. Avoid pairing click and dblclick handlers.
- Show a visible confirmation cue and announce the prompt politely. Avoid hover dependencies and short confirmation deadlines.
- On confirmation clear the preview, update the content once and reset stale effects. Cancel timers on state change. Offer a skip control and respect reduced motion.
- Represent mutually exclusive views with one mode value. Remove hidden controls from keyboard traversal. Preserve committed state and return focus to the opener.
- Test rapid changes, different consecutive choices, repeated confirmations, delayed taps, keyboard-only use, reading order and focus after returning.
