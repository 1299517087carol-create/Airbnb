---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=234-3963
facts_complete: true
open_questions: 0
---

# Tabs Plan

## Summary
Update Tabs to match Figma design (234:3963) — Underline Tabs and Pill Tabs.

## Changes
- Rename variants: `line` → `underline`, `contained` → `pill`
- Remove size variants (sm/md) — Figma only shows one size
- Tab text: 14px, semibold (590) selected, regular (400) unselected
- Tab colors: #222222 selected, #717171 unselected
- Underline: 2px bottom indicator, #222222
- Pill: rounded background for selected tab, #EBEBEB bg, #222222 text
- Remove orientation variants (vertical) — not in Figma

## Files
- src/components/Tabs/Tabs.tsx
- src/components/Tabs/Tabs.css
- src/components/Tabs/Tabs.stories.tsx
