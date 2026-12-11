---
kind: component
component: Card
revision: 5
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=238-2420&m=dev
facts_complete: true
open_questions: 0
---

# Reservation Confirmation Card Variant Update Plan

## Overview
Update the existing Card component's "confirmation" variant to match the Figma design exactly.

## Design Specifications (from Figma 238:2420)

### Size
- Width: 477px
- Height: 509px

### Layout
The Reservation Confirmation Card has a complex layout with:
1. Property image (124×106) at top-left
2. Property details (title, type, rating, reviews, superhost badge)
3. Booking protection message
4. Price details section with breakdown
5. Total section at bottom

### Colors
- Border: #DDDDDD (--color-border)
- Text primary: #222222 (--color-text)
- Text secondary: #5E5E5E (--color-neutral-08) - needs mapping decision
- Text tertiary: #717171 (--color-text-secondary)
- Image placeholder: #B0B0B0 (--color-neutral-06) - needs mapping decision
- Background: white (--color-surface)
- Shadow: elevation-03

### Typography
- Property type: 12px regular (#717171)
- Property title: 14px regular (#222222)
- Rating/reviews: 14px regular
- Section headers: 22px semibold
- Price breakdown labels: 16px regular with underline
- Price breakdown values: 16px regular
- Total label/value: 16px semibold

### Key Features
1. **Property Image**: 124×106px with rounded corners (12px)
2. **Property Details**:
   - Type: "Entire cabin" (12px, #717171)
   - Title: "Glacier Pines Cabin (New Hot Tub Installed!)" (14px, #222222)
   - Rating: 4.66 with star icon
   - Reviews: "(110 reviews)"
   - Superhost badge with icon
3. **Booking Protection**: "Your booking is protected by" with Airbnb logo
4. **Price Details Section**:
   - Header: "Price details" (22px semibold)
   - Line items with underlined labels:
     - 500 x 5 nights: $2,500
     - Long stay discount: $2,500
     - Cleaning fee: $200
     - Service fee: $0
   - Divider line
   - Total (USD): $2,400 (semibold)

## Color Mapping Decisions

Based on Figma facts:
- #5E5E5E → --color-neutral-08 (secondary text for booking protection message)
- #B0B0B0 → --color-neutral-06 (image placeholder background)

These are already defined in the token mapping.

## Implementation Plan

### Component Updates
Add confirmation-specific props to Card component:
```typescript
interface CardProps {
  // Existing props...
  // Confirmation-specific props
  propertyType?: string;  // e.g., "Entire cabin"
  propertyTitle?: string; // e.g., "Glacier Pines Cabin..."
  superhost?: boolean;
  bookingProtection?: string; // e.g., "Your booking is protected by"
  priceDetailsTitle?: string; // e.g., "Price details"
  totalCurrency?: string; // e.g., "USD"
}
```

### CSS Updates
Add confirmation variant specific styles:
- Card size: 477×509px
- Two-column layout for property image and details
- Price breakdown section with underlined labels
- Proper spacing and dividers
- Superhost badge styling

### Icons Required
- Star icon (rating)
- Dot separator (2×2px)
- Superhost icon (16×16px)
- Airbnb logo (for booking protection)

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Border | #DDDDDD | --color-border | Card border |
| Primary text | #222222 | --color-text | Most text |
| Secondary text | #5E5E5E | --color-neutral-08 | Booking protection |
| Tertiary text | #717171 | --color-text-secondary | Property type |
| Image placeholder | #B0B0B0 | --color-neutral-06 | Image background |
| Background | #FFFFFF | --color-surface | Card background |
| Shadow | elevation-03 | --shadow-elevation-03 | Card shadow |

## Verification Checklist

- [ ] Confirmation card renders with correct size (477×509)
- [ ] Property image displays correctly (124×106)
- [ ] Property details show type, title, rating, reviews
- [ ] Superhost badge displays when enabled
- [ ] Booking protection message shows with logo
- [ ] Price details section has correct header
- [ ] Price breakdown shows all line items with underlines
- [ ] Divider line appears before total
- [ ] Total shows currency and amount
- [ ] All colors match Figma specs
- [ ] Typography matches Figma specs
- [ ] Spacing matches Figma specs
