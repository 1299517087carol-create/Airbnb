---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
---

# Card Component Implementation Plan

## Component Overview

The Card component is a complex composite component with 6 variants representing different use cases in the Airbnb design system:

1. **Default Card** (303×387): Standard listing card with image, location, dates, price, rating
2. **Sleep Card** (319×268): Compact card for sleep-related listings
3. **Reservation Card** (373×532): Detailed reservation card with gradient overlay and pricing breakdown
4. **Reservation Confirmation Card** (477×509): Confirmation details card
5. **Discount Card** (324×429): Card showing discounted pricing
6. **Map Card** (327×289): Map-related card

## Design Specifications

### Common Elements
- **Image area**: Top section with rounded corners (12px radius)
- **Heart icon**: Favorite button (24×24) positioned top-right
- **Star rating**: Rating display with star icon
- **Text hierarchy**: 
  - Primary text: #222222 (--color-text)
  - Secondary text: #5E5E5E (--color-neutral-08)
  - Success text: #008A05 (--color-success)
- **Shadow**: elevation-03 (0px 6px 16px rgba(0,0,0,0.12))
- **Border**: #DDDDDD (--color-border) for dividers

### Variant-Specific Features

#### Default Card
- Image placeholder: #B0B0B0 (--color-neutral-06)
- Location, dates, price, rating display
- Pagination dots (ellipses)

#### Sleep Card
- Compact layout (319×268)
- Similar structure to Default Card

#### Reservation Card
- Gradient overlay: --gradient-card-1
- Complex pricing breakdown with strikethrough
- Date range display
- Rating and reviews

#### Reservation Confirmation Card
- Confirmation details layout
- Booking information
- Total price display

#### Discount Card
- Original price with strikethrough
- Discounted price display
- Total savings calculation

#### Map Card
- Map placeholder area
- Location pin icon
- Date range display

## Token Mapping

| Element | Figma Value | Token | Usage |
|---------|-------------|-------|-------|
| Primary text | #222222 | --color-text | Titles, prices |
| Secondary text | #5E5E5E | --color-neutral-08 | Subtitles, descriptions |
| Success text | #008A05 | --color-success | Discount indicators |
| Image placeholder | #B0B0B0 | --color-neutral-06 | Image background |
| Border | #DDDDDD | --color-border | Dividers |
| Surface | #FFFFFF | --color-surface | Card background |
| Shadow | elevation-03 | --shadow-elevation-03 | Card elevation |
| Gradient | --gradient-card-1 | --gradient-card-1 | Reservation Card overlay |

## Color Mapping Decisions

Based on user approval:
- #B0B0B0 → --color-neutral-06 (image placeholder background)
- #5E5E5E → --color-neutral-08 (secondary text)

These mappings are already defined in the token mapping table above.

## Implementation Approach

### Component Structure
```tsx
<Card variant="default" />
<Card variant="sleep" />
<Card variant="reservation" />
<Card variant="confirmation" />
<Card variant="discount" />
<Card variant="map" />
```

### Props
- `variant`: Card type (default, sleep, reservation, confirmation, discount, map)
- `image`: Image source or placeholder
- `title`: Main title text
- `subtitle`: Secondary text
- `price`: Price display
- `rating`: Rating value
- `reviews`: Review count
- `dates`: Date range
- `children`: Additional content slots

### CSS Structure
- Base card styles with shadow and border-radius
- Image container with aspect ratio
- Content area with proper spacing
- Variant-specific layouts
- Icon positioning
- Text hierarchy

## Icons Required
- Heart icon (favorite)
- Star icon (rating)
- Pagination dots
- Map pin icon (for Map Card)

## Verification Checklist
- [ ] All 6 variants render correctly
- [ ] Proper spacing and alignment
- [ ] Correct colors and tokens
- [ ] Shadow and elevation
- [ ] Icon positioning
- [ ] Text hierarchy
- [ ] Responsive behavior
- [ ] Accessibility (semantic HTML, ARIA labels)
