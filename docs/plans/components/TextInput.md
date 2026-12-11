---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=208-2159
facts_complete: true
open_questions: 0
---

# TextInput Plan

## Summary
Update TextInput CSS and TSX to match Figma Inputs design (208:2159).

## Changes
- Border: #C2C2C2 → #B0B0B0 (--color-neutral-06)
- Background: #F7F7F7 → white (--color-surface)
- Input text: 14px → 16px
- Hover border: primary → #222222 (--color-text)
- Focus: outline primary → 2px border #222222
- Error bg: none → #FEF8F6 (--color-error-01)
- Error helper: add error icon
- Add icon prop (right side, 16×16)
- Remove size variants (sm/md/lg) — not in Figma

## Files
- src/components/TextInput/TextInput.tsx
- src/components/TextInput/TextInput.css
- src/components/TextInput/TextInput.stories.tsx
