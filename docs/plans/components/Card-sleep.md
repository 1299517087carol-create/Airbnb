---
kind: component
component: Card
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=234-3666&m=dev
facts_complete: true
open_questions: 0
scope_nodes: [234:3666]
---

# Sleep Card Variant Update Plan

## Overview
Update the existing Card component's "sleep" variant to match the Figma design exactly.

## Design Specifications (from Figma 234:3666)

### Size
- Width: 207px
- Height: 143px

### Layout
- Vertical layout with:
  1. Bed type icon (24×24) at top
  2. Bedroom title (16px semibold)
  3. Bed description (14px regular)

### Colors
- Border: #DDDDDD (--color-border)
- Text: #222222 (--color-text)
- Background: white (--color-surface)

### Typography
- Title: 16px semibold (Body Copy/16pt Semibold)
- Description: 14px regular (Body Copy/14pt Regular)
- Line height: 100%

### Spacing
- Left padding: 24px
- Icon top: 23.51px from top
- Title top: 64px from top
- Description top: 91px from top

### Icons
- Bed icon: 24×24 SVG (Queen Bed variant)
  - imgGroup11: Single Bed icon
  - imgGroup15: Queen Bed icon

## Implementation Plan

### Component Updates
Add sleep-specific props to Card component:
```typescript
interface CardProps {
  // Existing props...
  // Sleep-specific props
  bedroomTitle?: string;  // e.g., "Bedroom 1"
  bedDescription?: string; // e.g., "1 queen bed"
  bedType?: "single" | "queen"; // Bed type for icon
}
```

### CSS Updates
Add sleep variant specific styles:
- Remove image section for sleep variant
- Remove heart icon for sleep variant
- Remove pagination dots for sleep variant
- Add bed icon section
- Adjust spacing to match Figma (24px left padding)
- Use correct typography tokens

### SVG Icons
Download and embed the bed icons:
- Single Bed: imgGroup11
- Queen Bed: imgGroup15

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Border | #DDDDDD | --color-border | Card border |
| Text | #222222 | --color-text | All text |
| Background | #FFFFFF | --color-surface | Card background |
| Title font | 16px semibold | --text-type-body-copy-16pt-semibold | Bedroom title |
| Description font | 14px regular | --text-body-2 | Bed description |

## Verification Checklist

- [ ] Sleep card renders with correct size (207×143)
- [ ] Bed icon displays correctly (24×24)
- [ ] Title uses 16px semibold font
- [ ] Description uses 14px regular font
- [ ] Border color is #DDDDDD
- [ ] Text color is #222222
- [ ] Spacing matches Figma (24px left padding)
- [ ] No image section in sleep variant
- [ ] No heart icon in sleep variant
- [ ] No pagination dots in sleep variant
- [ ] Other variants remain unchanged
