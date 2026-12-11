---
kind: component
component: Dropdown
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=233-1943
facts_complete: true
open_questions: 0
---

# Dropdown Plan

## Summary
Update Dropdown CSS to match Figma Menu / Open design (233:1943).

## Changes
- List border: #DDDDDD → #B0B0B0 (--color-neutral-06)
- List shadow: var(--shadow-lg) → 0px 4px 18px rgba(0,0,0,0.17)
- List background: --color-surface-raised → --color-surface (white)
- Option padding: 8px 12px → 16px
- Option font: 14px → 16px
- Selected style: bg primary → bg --color-surface-raised (#F7F7F7)
- Hover/active: bg --color-surface-raised

## Files
- src/components/Dropdown/Dropdown.css
