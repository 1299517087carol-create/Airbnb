---
kind: component
component: RadioButton
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=234-2400&m=dev
facts_complete: true
open_questions: 0
---

# RadioButton Plan

## Summary
Update RadioButton to match Figma design (234:2400) — Radio Buttons section.

## Changes
- Remove `orientation` prop (Figma shows vertical only)
- Keep `subText` prop (visible in larger variants)
- Remove horizontal layout CSS
- Update stories to show vertical only
- Remove Horizontal and Matrix stories

## Files
- src/components/RadioButton/RadioButton.tsx
- src/components/RadioButton/RadioButton.css
- src/components/RadioButton/RadioButton.stories.tsx
