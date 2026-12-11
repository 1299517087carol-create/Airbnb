# Listing Detail Page Plan

## Overview
Implement the Listing Detail page based on Figma design (node 359-2849). The page has a two-column layout with main content on the left and a sticky reservation card on the right.

## Figma Source
- URL: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=359-2849&m=dev
- Base size: 1403×2524
- Component: Component 1 (378:5446)

## Layout Structure

### Two-Column Layout
- **Left column (flex: 1)**: Main content area with all listing details
- **Right column (360px, sticky)**: Reservation/booking card

### Sections (Top to Bottom)

#### 1. Photo Gallery
- Grid layout: 2fr (left) + 1fr (right)
- Left: One large image (aspect-ratio 16/9)
- Right: Two stacked images (flex: 1 each)
- "Show more" button positioned at bottom-right
- Gap: 8px
- Border-radius: 12px for all images

#### 2. Title + Actions Row
- Title: "Entire guest suite in Groveland, California" (28px, 700 weight)
- Subtitle: "12 guests · 4 bedrooms · 4 beds · 3 baths" (16px, underlined)
- Rating: "★ 4.91 · 12 reviews" (16px, underlined)
- Action buttons: Share and Save (outline variant)

#### 3. Main Content (Left Column)

##### 3.1 Bedroom Section
- Heading: "Where you'll sleep" (22px, 700 weight)
- Card component (variant="sleep"): Bedroom 1 with Queen bed

##### 3.2 Amenities Section
- Heading: "What this place offers" (22px, 700 weight)
- Grid: 2 columns
- 12 amenities with icons:
  - Kitchen, Wifi, TV, Free parking on premises, Hot tub
  - Air conditioning, Washer, Dryer, Smoke alarm
  - Carbon monoxide alarm, First aid kit, Fire extinguisher

##### 3.3 Other Rooms Section
- Heading: "Other Rooms" (22px, 700 weight)
- Grid: 4 columns, gap 24px
- 4 room cards (variant="sleep"): Bedroom 1-4, each with Queen bed
- Image aspect-ratio: 4/3

##### 3.4 Reviews Section
- Heading: "Reviews" (22px, 700 weight)
- Rating summary: "★ 4.91 · 12 reviews" (18px, 700 weight)
- Rating bars (Reviews component, variant="scale"):
  - Cleanliness: 5.0
  - Accuracy: 5.0
  - Communication: 5.0
  - Location: 5.0
- Review cards grid: 2 columns
  - 2 review cards (Reviews component, variant="review")
  - Each with avatar, name, date, 5 stars, comment text

#### 4. Reservation Card (Right Column - Sticky)
- Position: sticky, top: 100px
- Width: 360px
- Card component (variant="reservation"):
  - Price: $289/night
  - Rating: 4.91 (12 reviews)
  - Date picker: Check-in/Checkout dates
  - Guests: 1 guest
  - Price breakdown:
    - 500 x 5 nights: $1,445
    - Long stay discount: -$100
    - Cleaning fee: $85
    - Service fee: $229
  - Total: $1,659 (before taxes)
  - Reserve button (primary variant)
  - Note: "You won't be charged yet"

#### 5. Footer
- Background: #F7F7F7
- Text: "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap" (14px, #717171)

## Components to Use

### Existing Components
1. **Button** (src/components/Button/Button.tsx)
   - variant: "primary" | "outline"
   - size: "l" | "m"
   - Used for: Reserve, Share, Save, Show more

2. **Card** (src/components/Card/Card.tsx)
   - variant: "sleep" | "reservation"
   - Props vary by variant
   - Used for: Bedroom cards, Reservation card

3. **Reviews** (src/components/Reviews/Reviews.tsx)
   - variant: "scale" | "review"
   - "scale": Rating bars with categories
   - "review": Individual review cards with avatar, name, date, comment

4. **Text** (src/components/Text/Text.tsx)
   - as: "h1" | "h2" | "p" | "span"
   - variant: "title" | "body" | "body-sm"
   - tone: "default" | "secondary"

### Unresolved Question
**Card component (363:3260)**: The Figma design references a Card instance, but the original component/set name is not exposed unambiguously by the metadata. Need to clarify:
- Is this the existing Card component from the kit?
- Or is it a different Card variant that needs to be created?
- What are the exact props and variants needed?

## Color Tokens

### Semantic Tokens (Already Mapped)
- `--color-text`: #222222 (primary text)
- `--color-text-secondary`: #717171 (secondary text)
- `--color-bg`: #FFFFFF (background)
- `--color-border`: #DDDDDD (borders)
- `--color-primary`: #FF385C (accent/primary actions)
- `--color-success`: #008A05 (discounts)
- `--color-on-primary`: #FFFFFF (text on primary)

### Colors Needing Mapping
The following colors from Figma need semantic token mapping:
- #D3D3D3 (background) - likely `--color-neutral-04`
- #B0B0B0 (background) - likely `--color-neutral-06`
- #5E5E5E (text/icon) - likely `--color-neutral-08`
- #D9D9D9 (background) - needs mapping
- #1A1C1C (text/icon) - needs mapping
- #F4F3F2 (background) - needs mapping
- #E3E2E1 (border) - needs mapping
- #5B403C (text/icon) - needs mapping
- #2F3130 (background) - needs mapping
- #F1F0F0 (text/icon) - needs mapping

## Gradient Tokens
- `--gradient-part-1`: Used for primary button backgrounds (already imported)

## Typography
- Font family: "SF Pro", system-ui, -apple-system, sans-serif
- Base size: 16px
- Heading sizes: 28px (h1), 22px (h2), 18px (h3)
- Body sizes: 16px, 14px, 12px
- Font weights: 400 (regular), 590 (semibold), 700 (bold)

## Spacing
- Page max-width: 1280px
- Page padding: 0 80px
- Section spacing: 40px vertical
- Grid gaps: 8px (gallery), 24px (rooms, reviews)
- Border radius: 12px (cards, images), 8px (buttons)

## Shadows
- `--shadow-sm`: 0 1px 2px rgba(0,0,0,.06) - booking card
- `--shadow-md`: 0 4px 12px rgba(0,0,0,.08) - elevated elements
- `--shadow-lg`: 0 12px 32px rgba(0,0,0,.12) - modals/dropdowns

## Implementation Steps

1. **Resolve Card component question** - Clarify which Card component to use
2. **Map remaining color tokens** - Assign semantic roles to unmapped colors
3. **Update StayDetailsPage.tsx** - Restructure to match Figma layout
4. **Update StayDetailsPage.css** - Apply exact spacing, colors, typography
5. **Test responsive behavior** - Ensure layout works at different viewport sizes
6. **Verify all sections** - Check each section matches Figma design

## Questions for User

1. **Card component**: The Figma design references Card (363:3260). Should I use the existing Card component from the kit, or is this a different variant that needs to be created?

2. **Color mappings**: Should I proceed with the suggested mappings for the unmapped colors, or do you have specific semantic roles in mind?

3. **Icons**: The design includes many SVG icons (keyboard, star, heart, etc.). Should I:
   - Use the existing Icon component from the kit?
   - Inline the SVGs directly?
   - Create a new icon set?

4. **Images**: The photo gallery shows placeholder images. Should I:
   - Keep the current #E0E0E0 placeholders?
   - Use actual images from my-assets?
   - Add image URLs later?

## Status
- [ ] Card component question resolved
- [ ] Color tokens mapped
- [ ] Plan approved by user
- [ ] Implementation complete
- [ ] TypeScript check passes
- [ ] Build succeeds
