---
kind: component
component: CalloutIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=235-2613&m=dev
facts_complete: true
open_questions: 0
---

# CalloutIcon Component Plan

## Component Overview

The CalloutIcon component displays decorative multi-colored icons used in callout messages. It has 3 variants:
- **Diamond**: A diamond/gem shape with pink fill and accent stroke
- **Tags**: A price tag shape with pink fill and accent stroke
- **Clock**: A clock shape with pink fill and accent stroke

## Design Specifications

### Common Properties
- Size: 32×32px
- Colors:
  - Fill: #F6D7DF (--color-accent-01)
  - Stroke: #D03660 (--color-accent-02)
  - Background elements: #FFFFFF (--color-surface)

### Variant: Diamond
- Diamond shape with faceted appearance
- Pink fill (#F6D7DF) with accent stroke (#D03660)
- Multiple path elements creating the faceted look

### Variant: Tags
- Price tag shape
- Pink fill (#F6D7DF) with accent stroke (#D03660)
- White background elements
- Small circle detail (ellipse)

### Variant: Clock
- Clock face shape
- Pink fill (#F6D7DF) with accent stroke (#D03660)
- White background elements

## Component API

```typescript
interface CalloutIconProps {
  variant: 'diamond' | 'tags' | 'clock';
  className?: string;
}
```

## Implementation Notes

1. **Multi-colored SVG**: Unlike the existing Icon component which uses single-color SVGs with currentColor, CalloutIcon uses multi-colored SVGs with specific accent colors.

2. **Separate Component**: This is a separate component from Icon because:
   - Icon is for single-color icons that inherit color
   - CalloutIcon is for multi-colored decorative icons with specific accent colors
   - They serve different purposes in the design system

3. **SVG Paths**: The SVG paths are extracted from Figma and use the accent color tokens.

4. **Accessibility**: These are decorative icons, so they should be hidden from screen readers (aria-hidden="true").

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Fill | #F6D7DF | --color-accent-01 | Accent 01 |
| Stroke | #D03660 | --color-accent-02 | Accent 02 |
| Background | #FFFFFF | --color-surface | White elements |

## Verification Checklist

- [ ] All 3 variants render correctly
- [ ] Colors match Figma specs (accent-01 and accent-02)
- [ ] Size is 32×32px
- [ ] SVG paths match Figma design
- [ ] Component is accessible (decorative, aria-hidden)
