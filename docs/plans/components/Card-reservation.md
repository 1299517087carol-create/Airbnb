---
kind: component
component: Card
revision: 4
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=238-2383&m=dev
facts_complete: true
open_questions: 0
---

# Reservation Card Variant Update Plan

## Overview
Update the existing Card component's "reservation" variant to match the Figma design exactly.

## Design Specifications (from Figma 238:2383)

### Size
- Width: 373px
- Height: 532px

### Layout
The Reservation Card has a complex layout with:
1. Price section at top (original price with strikethrough, discounted price)
2. Rating and reviews section
3. Date picker section (check-in/check-out dates, guests)
4. Gradient "Reserve" button
5. Price breakdown section (nightly rate, discounts, fees, total)

### Colors
- Border: #DDDDDD (--color-border) for card border
- Text primary: #222222 (--color-text)
- Text secondary: #5E5E5E (--color-neutral-08)
- Text tertiary: #717171 (--color-text-secondary)
- Success/discount: #008A05 (--color-success)
- White: #FFFFFF (--color-surface)
- Gradient: var(--gradient-card-1) for Reserve button

### Typography
- Header: 22px semibold (Header/22pt Semibold)
- Price: 22px semibold
- Body: 16px regular/semibold
- Small labels: 10px semibold (CHECK-IN, CHECKOUT, GUESTS)
- Micro text: 14px regular

### Key Features
1. **Price Display**: Original price ($500) with strikethrough, discounted price ($440)
2. **Rating**: Star icon + rating (4.99) + dot separator + reviews (337 reviews)
3. **Date Picker**: Two-column layout with check-in/check-out dates, guests below
4. **Reserve Button**: Full-width gradient button with white text
5. **Price Breakdown**: 
   - 500 x 5 nights: $2,500
   - Long stay discount: -$300 (green)
   - Cleaning fee: $200
   - Service fee: $0
   - Total before taxes: $2,400 (bold)

## Implementation Plan

### Component Updates
Add reservation-specific props to Card component:
```typescript
interface CardProps {
  // Existing props...
  // Reservation-specific props
  originalPrice?: string;
  discountedPrice?: string;
  checkInDate?: string;
  checkOutDate?: string;
  guests?: string;
  priceBreakdown?: Array<{
    label: string;
    value: string;
    isDiscount?: boolean;
  }>;
  totalLabel?: string;
  totalValue?: string;
}
```

### CSS Updates
Add reservation variant specific styles:
- Card size: 373×532px
- Price section with strikethrough
- Date picker layout
- Gradient button styling
- Price breakdown table layout
- Proper spacing and borders

### Icons Required
- Star icon (rating)
- Dot separator (2×2px)

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Card border | #DDDDDD | --color-border | Main border |
| Primary text | #222222 | --color-text | Most text |
| Secondary text | #5E5E5E | --color-neutral-08 | Subtitles |
| Tertiary text | #717171 | --color-text-secondary | Labels |
| Success/discount | #008A05 | --color-success | Discount amounts |
| Gradient button | var(--gradient-card-1) | --gradient-card-1 | Reserve button |

## Verification Checklist

- [ ] Reservation card renders with correct size (373×532)
- [ ] Price section shows original and discounted prices
- [ ] Rating displays correctly with star icon
- [ ] Date picker shows check-in/check-out dates and guests
- [ ] Reserve button has gradient background
- [ ] Price breakdown shows all line items
- [ ] Discount amounts are green
- [ ] Total is bold
- [ ] All colors match Figma specs
- [ ] Typography matches Figma specs
- [ ] Spacing matches Figma specs
