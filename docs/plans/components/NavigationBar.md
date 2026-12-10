---
kind: component
component: NavigationBar
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=235-2441&m=dev
facts_complete: true
open_questions: 0
---

# NavigationBar Component Plan

## Overview
A navigation bar component with three variants for different pages and states.

## Variants

### 1. Main Navigation (1440×81)
- Full-width navigation bar
- Contains: Logo, search dropdown, login/profile section
- Border: bottom border #DDDDDD (--color-border)

### 2. Stays Navigation (352×48)
- Compact search bar for stays page
- Contains: Location, dates, guests inputs with search button
- Border: #EBEBEB (--color-neutral-02)

### 3. Expanded Stays Navigation (743×63)
- Expanded search bar with separate inputs
- Contains: Where, Check-in, Check-out, Who inputs with search button
- Border: #D3D3D3 (--color-neutral-04)

## Design Specifications

### Colors
| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Main border | #DDDDDD | --color-border | Bottom border |
| Dropdown border | #EBEBEB | --color-neutral-02 | Search dropdown |
| Primary text | #222222 | --color-text | Labels, values |
| Secondary text | #5E5E5E | --color-neutral-08 | Placeholder text |
| Expanded border | #D3D3D3 | --color-neutral-04 | Expanded nav border |
| Expanded text | #717171 | --color-text-secondary | Expanded nav labels |

### Typography
- Labels: 13px semibold (Body Copy/13pt Semibold)
- Placeholders: 13px regular (Body Copy/13pt Regular)
- Expanded labels: 12px semibold (Body Copy/12pt Semibold)
- Expanded placeholders: 14px regular (Body Copy/14pt Regular)

### Layout
- Main Navigation: Full width (1440px), height 81px
- Stays Navigation: Width 352px, height 48px, rounded corners (500px)
- Expanded Stays Navigation: Width 743px, height 63px

### Components
- Logo: 102×32px image
- Search dropdown: Rounded pill shape with shadow
- Search button: Circular with icon
- Input separators: Vertical lines

## Nested Parts
- Logo: Image component (needs to be resolved)

## Implementation Notes

1. **Responsive behavior**: Main navigation is full-width, others are fixed width
2. **Search dropdown**: Complex component with multiple inputs and separators
3. **Accessibility**: Proper labeling for search inputs
4. **Icons**: Multiple SVG icons for search, menu, profile, etc.

## Questions
- Q: How should the Logo nested part be handled? Should it be a separate component or inline?
  - A: Separate component - Create a separate Logo component that can be reused (chosen in chat)

## API Proposal

```typescript
interface NavigationBarProps {
  variant: 'main' | 'stays' | 'expanded-stays';
  logo?: ReactNode;
  onSearch?: (query: SearchQuery) => void;
}

interface SearchQuery {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}
```

## Verification Checklist
- [ ] All three variants render correctly
- [ ] Colors match Figma specs
- [ ] Typography matches Figma specs
- [ ] Layout dimensions are correct
- [ ] Search dropdown is interactive
- [ ] Inputs are accessible
- [ ] Icons display correctly
- [ ] Responsive behavior works
