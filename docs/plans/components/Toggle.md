---
kind: component
component: Toggle
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=218-1869
facts_complete: true
open_questions: 0
---

# Toggle Plan

## Summary
Update Toggle to match Figma Toggle with Labels design (218:1869).

## Changes
- Track size: 48×24 → **48×32**
- Thumb size: 18×18 → **30×30**
- Off bg: #C2C2C2 → **#B0B0B0** (--color-neutral-06)
- On bg: #FF385C → **#222222** (--color-text)
- Hover off: → **#717171** (--color-neutral-07)
- Hover on: → **#222222** (same as on)
- Focus: outline primary → **2px border #222222**
- Label: 14px → **16px**
- Add **subtext** prop (14px #5E5E5E)
- Add **checkmark** on thumb when on
- Remove size variants (sm/md) — Figma only shows Medium

## Files
- src/components/Toggle/Toggle.tsx
- src/components/Toggle/Toggle.css
- src/components/Toggle/Toggle.stories.tsx
