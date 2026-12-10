---
kind: component
component: RadioButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=213-1943&m=dev
facts_complete: true
open_questions: 0
---

# RadioButton Component Update Plan

## Overview
Update the existing RadioButton component to match the Airbnb Figma design with support for:
- Subtext (optional description below label)
- Proper states: Default, Hover, Focus
- Checked/Unchecked states with custom radio button styling

## Design Specifications

### Radio Button Box
- Size: 24×24px
- Shape: Circle
- Unchecked: White fill with #C2C2C2 border (--color-border-strong)
- Checked: #222222 fill (--color-text) with white inner circle (4px radius)
- Hover: Border changes to #222222 (--color-text)
- Focus: Border changes to #222222 (--color-text), focus ring appears

### Layout
- Gap between radio and text: 12px (no subtext), 16px (with subtext)
- Main label: 16px font size, #222222 (--color-text)
- Subtext: 14px font size, #5E5E5E (--color-neutral-08)
- Subtext gap from main label: 4px

### States
- **Default**: Border as specified above
- **Hover**: Border changes to #222222 (--color-text)
- **Focus**: Border changes to #222222 (--color-text), focus ring appears

## Implementation Plan

### Props to Add/Update
```typescript
interface RadioButtonProps {
  // Existing props
  orientation?: RadioButtonOrientation;
  label?: string;
  items?: RadioButtonOption[];
  selected?: string;
  defaultSelected?: string;
  onSelectedChange?: (value: string) => void;
  
  // New props for single radio button
  subText?: string; // Optional description below label
}

interface RadioButtonOption {
  value: string;
  label: string;
  subText?: string; // Optional description
  disabled?: boolean;
}
```

### CSS Updates
1. Replace native radio button with custom styled radio button
2. Add subtext styling
3. Update states (hover, focus) with proper border colors
4. Use proper spacing and typography tokens

### Custom Radio Button SVG
- Unchecked: Circle with border
- Checked: Filled circle with white inner circle
- Use CSS to switch between states

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Border (unchecked) | #C2C2C2 | --color-border-strong | Neutral 05 |
| Fill (checked) | #222222 | --color-text | Shade 02 |
| Hover border | #222222 | --color-text | Shade 02 |
| Main label text | #222222 | --color-text | Shade 02 |
| Subtext | #5E5E5E | --color-neutral-08 | Neutral 08 |

## Verification Checklist

- [ ] Unchecked state shows white circle with border
- [ ] Checked state shows filled circle with white inner circle
- [ ] Hover state changes border color
- [ ] Focus state shows focus ring
- [ ] Subtext displays below main label
- [ ] All text uses correct colors and font sizes
- [ ] Keyboard navigation works (Space to select, arrow keys for groups)
- [ ] Screen reader announces state correctly
- [ ] Works for both single radio and radio groups
