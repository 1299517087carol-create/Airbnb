---
kind: component
component: Tile
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=235-2115
facts_complete: true
open_questions: 0
---

# Tile Plan

## Summary
Update Tile to match Figma design (235:2115) — Tiles section with Sleep Card, Property Type, Sleep Areas.

## Changes
- Remove variants not in Figma: "selectable", "expandable"
- Keep: "base", "clickable"
- Update border: #DDDDDD (--color-neutral-03)
- Update background: #F7F7F7 (--color-neutral-01)
- Update text: 14px regular
- Remove: selected state, check icon, details/expandable
- Simplify API

## Files
- src/components/Tile/Tile.tsx
- src/components/Tile/Tile.css
- src/components/Tile/Tile.stories.tsx
