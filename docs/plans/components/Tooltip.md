---
kind: component
component: Tooltip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=235-2931
facts_complete: true
open_questions: 0
---

# Tooltip Plan

## Summary
Update Tooltip to match Figma design (235:2931) — Tooltips with color variants, title, and close button.

## Changes
- Add `color` prop: "white" (default) | "black"
- Add `title` prop: optional title text (14px semibold)
- Add `dismissible` prop: shows close button
- White variant: white bg, #D3D3D3 border, dark text
- Black variant: #222222 bg, white text, no border
- Add arrow/pointer shape (CSS triangle or SVG)
- Update padding to 16px
- Update text to 14px regular
- Title: 14px semibold (590), margin-bottom 8px

## Files
- src/components/Tooltip/Tooltip.tsx
- src/components/Tooltip/Tooltip.css
- src/components/Tooltip/Tooltip.stories.tsx
