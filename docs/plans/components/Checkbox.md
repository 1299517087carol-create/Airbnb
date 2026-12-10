---
kind: component
component: Checkbox
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=209-1419&m=dev
facts_complete: true
open_questions: 0
---

# Checkbox Component Update Plan

## Overview
Update the existing Checkbox component to match the Airbnb Figma design with support for:
- Two sizes: Small (24x24) and Medium (24x24)
- Sub text (optional description below label)
- Proper states: Default, Hover, Focus
- Checked/Unchecked states

## Design Specifications

### Sizes
- **Small**: 24x24 checkbox box, no sub text support
- **Medium**: 24x24 checkbox box, with optional sub text

### Colors
- **Unchecked border**: #C2C2C2 (--color-border-strong)
- **Checked background**: #222222 (--color-text)
- **Hover/Focus border**: #222222 (--color-text)
- **Main label text**: #222222 (--color-text)
- **Sub text**: #5E5E5E (--color-neutral-08)

### States
- **Default**: Border color as specified above
- **Hover**: Border changes to #222222
- **Focus**: Border changes to #222222, focus ring appears

### Layout
- Checkbox box: 24x24 with 4px border radius
- Gap between checkbox and text: 12px
- Main label: 16px font size (Medium), 14px (Small)
- Sub text: 14px font size, 4px gap from main label

## Implementation Plan

### Props to Add/Update
```typescript
interface CheckboxProps {
  // Existing props
  indeterminate?: boolean;
  invalid?: boolean;
  label?: string;
  children?: ReactNode;
  
  // New props
  size?: 'small' | 'medium';  // Default: 'medium'
  subText?: string;            // Optional description
}
```

### CSS Updates
1. Add size variants (`.ds-checkbox--small`, `.ds-checkbox--medium`)
2. Add sub text styling (`.ds-checkbox__subtext`)
3. Update checkbox box styling:
   - Unchecked: border with --color-border-strong
   - Checked: background with --color-text, white checkmark
   - Hover: border changes to --color-text
   - Focus: border changes to --color-text, focus ring
4. Update label styling with proper font sizes

### SVG Checkmark
Use the Figma-provided checkmark SVG path:
```
M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z
```

## Verification Checklist
- [ ] Small size renders correctly (24x24)
- [ ] Medium size renders correctly (24x24)
- [ ] Checked state shows filled background with checkmark
- [ ] Unchecked state shows border only
- [ ] Hover state changes border color
- [ ] Focus state shows focus ring
- [ ] Sub text displays below main label
- [ ] All text uses correct colors and font sizes
- [ ] Keyboard navigation works (Space to toggle)
- [ ] Screen reader announces state correctly
