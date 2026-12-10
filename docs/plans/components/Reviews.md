---
kind: component
component: Reviews
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=234-2300&m=dev
facts_complete: true
open_questions: 0
---

# Reviews Component Plan

## Component Overview
The Reviews component displays user reviews with two variants:
1. **Review**: Single review with avatar, name, date, and comment
2. **Review Scale**: Multiple rating categories with progress bars and scores

## Design Specifications

### Review Variant
- Layout: Avatar (40x40) + Content area
- Avatar: Circular image, 40x40px
- Name: 16pt Semibold, #222222 (--color-text)
- Date: 14pt Regular, #717171 (--color-text-secondary)
- Comment: 14pt Regular, #222222 (--color-text)
- Spacing: 12px between avatar and content, 8px between name/date/comment

### Review Scale Variant
- Layout: Vertical list of rating rows
- Each row contains:
  - Category name: 14pt Regular, #222222 (--color-text), width 174px
  - Progress bar: 104px wide, 4px tall, rounded corners (4px)
    - Background: #D3D3D3 (--color-neutral-04)
    - Fill: #222222 (--color-text)
  - Score: 12pt Medium, #222222 (--color-text)
- Spacing: 8px between rows, 12px between elements in row

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Primary text | #222222 | --color-text | Names, comments, scores |
| Secondary text | #717171 | --color-text-secondary | Dates |
| Progress bar background | #D3D3D3 | --color-neutral-04 | Unfilled portion |
| Progress bar fill | #222222 | --color-text | Filled portion |

## Component API

```typescript
interface ReviewProps {
  avatar?: string; // URL for avatar image
  name: string;
  date: string;
  comment: string;
}

interface ReviewScaleProps {
  ratings: Array<{
    category: string;
    score: number; // 0-5
  }>;
}

type ReviewsVariant = 'review' | 'scale';

interface ReviewsProps {
  variant: ReviewsVariant;
  // For review variant
  avatar?: string;
  name?: string;
  date?: string;
  comment?: string;
  // For scale variant
  ratings?: Array<{
    category: string;
    score: number;
  }>;
}
```

## Implementation Notes

1. **Progress Bar Calculation**: Score (0-5) maps to width percentage (0-100%)
   - Formula: (score / 5) * 104px = fill width
   - Example: 4.8/5 = 99.84px ≈ 100px

2. **Avatar**: Use img tag with fallback for missing images

3. **Accessibility**: 
   - Use semantic HTML (article for review, dl/dt/dd for ratings)
   - Progress bars should have aria-label describing the rating

## Verification Checklist

- [ ] Review variant displays avatar, name, date, comment correctly
- [ ] Review Scale variant displays all rating categories
- [ ] Progress bars calculate width correctly based on score
- [ ] Colors match Figma specs
- [ ] Typography matches Figma specs
- [ ] Spacing matches Figma specs
- [ ] Component is responsive and doesn't break at different widths
