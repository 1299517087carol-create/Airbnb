---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=235-2641&m=dev
facts_complete: true
open_questions: 0
---

# Callout Component Plan

## Overview
The Callout component displays highlighted information or status messages. It has two variants:
- **Property Highlight**: Shows a message with a decorative icon (e.g., "This is a rare find")
- **Cancelation**: Shows a canceled reservation with image and details

## Design Specifications

### Common Properties
- Background: white (--color-surface)
- Border: 1px solid #DDDDDD (--color-border)
- Border radius: 12px (--radius-lg)
- Padding: 24px (--spacing-6)

### Variant: Property Highlight
- Size: 349×86
- Layout: Horizontal (text + icon)
- Text: 16px, mixed weights
  - Bold: "This is a rare find."
  - Regular: "Hope's place on Airbnb is usually fully booked."
- Icon: Diamond/gem shape (32×32)
  - Fill: #F6D7DF (accent-01)
  - Stroke: #D03660 (accent-02)

### Variant: Cancelation
- Size: 361×165
- Layout: Vertical (title + content row)
- Title: "Your reservation" (18px semibold)
- Content row:
  - Image placeholder: 108×72, background #DDDDDD, rounded 12px
  - Details:
    - Status: "CANCELED" (12px semibold, #C13515 --color-danger)
    - Property name: "tiny house, tiny farm" (16px semibold)
    - Reservation code: "Reservation code: XMPQKAPZ6D" (12px regular)
- Gap between elements: 24px vertical, 16px horizontal, 2px/8px internal

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Border | #DDDDDD | --color-border | Neutral 03 |
| Text | #222222 | --color-text | Shade 02 |
| Danger text | #C13515 | --color-danger | Error 02 |
| Icon fill | #F6D7DF | --color-accent-01 | Accent 01 |
| Icon stroke | #D03660 | --color-accent-02 | Accent 02 |
| Image placeholder | #DDDDDD | --color-border | Neutral 03 |

## Component API

```typescript
interface CalloutProps {
  variant: 'highlight' | 'cancelation';
  // For highlight variant
  title?: string;
  description?: string;
  // For cancelation variant
  reservationTitle?: string;
  status?: string;
  propertyName?: string;
  reservationCode?: string;
  imageUrl?: string;
}
```

## Implementation Notes

1. **Icon**: The diamond icon is an SVG with specific paths. I'll extract it from the Figma asset.
2. **Layout**: Use flexbox for both variants with appropriate gaps.
3. **Typography**: Use the existing text tokens (text-body-1, text-body-2, etc.)
4. **Image**: For cancelation, support both placeholder and actual image via imageUrl prop.
5. **Accessibility**: Ensure proper heading hierarchy and ARIA labels where needed.

## Verification Checklist

- [ ] Both variants render correctly
- [ ] Colors match Figma specs
- [ ] Typography matches Figma specs
- [ ] Spacing and layout match Figma specs
- [ ] Icon renders correctly for highlight variant
- [ ] Image placeholder shows for cancelation without imageUrl
- [ ] Actual image shows when imageUrl is provided
- [ ] Component is responsive and doesn't break at different widths
