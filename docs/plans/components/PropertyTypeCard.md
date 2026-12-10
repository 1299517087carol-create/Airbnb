---
kind: component
component: PropertyTypeCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=234-2853&m=dev
facts_complete: true
open_questions: 0
---

# PropertyTypeCard Component Plan

## Overview
A selectable card component for property type selection. Displays an icon and label with multiple interactive states.

## Design Specifications

### Structure
- Container: 166×123px, border-radius 12px, padding 16px
- Icon: 32×32px at top
- Label: 16px semibold text below icon
- Gap between icon and label: 40px

### States and Colors

#### Default State
- Background: white (--color-surface)
- Border: 1px solid #DDDDDD (--color-border)
- Icon/Text: #222222 (--color-text)

#### Hover State
- Background: white (--color-surface)
- Border: 1px solid #222222 (--color-text)
- Icon/Text: #222222 (--color-text)

#### Pressed State
- Background: white (--color-surface)
- Border: 1px solid #222222 (--color-text)
- Icon/Text: #222222 (--color-text)
- Size: 161×119px (slightly smaller)

#### Focus State
- Background: white (--color-surface)
- Outer border: 1px solid #222222 (--color-text)
- Inner border: 1px solid #DDDDDD (--color-border)
- Icon/Text: #222222 (--color-text)
- Size: 172×129px (larger to accommodate double border)

#### Selected State
- Background: #F7F7F7 (--color-surface-raised)
- Border: 1px solid #222222 (--color-text)
- Icon/Text: #222222 (--color-text)

### Typography
- Font: SF Pro
- Size: 16px
- Weight: Semibold (590)
- Line height: 100%

### Icon
- Size: 32×32px
- Color: #222222 (--color-text)
- SVG: House icon (provided in facts)

## Component API

```typescript
interface PropertyTypeCardProps {
  icon: ReactNode;
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}
```

## Implementation Notes

1. **Selectable**: Component can be selected/deselected
2. **Keyboard accessible**: Should support keyboard navigation
3. **Focus management**: Double border effect in focus state
4. **Responsive sizing**: Different sizes for different states (pressed smaller, focus larger)

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Background (default) | #FFFFFF | --color-surface | White |
| Background (selected) | #F7F7F7 | --color-surface-raised | Neutral 01 |
| Border (default) | #DDDDDD | --color-border | Neutral 03 |
| Border (hover/pressed/focus/selected) | #222222 | --color-text | Shade 02 |
| Icon/Text | #222222 | --color-text | Shade 02 |

## Verification Checklist

- [ ] Default state renders correctly
- [ ] Hover state changes border color
- [ ] Pressed state changes border and slightly reduces size
- [ ] Focus state shows double border effect
- [ ] Selected state changes background and border
- [ ] Icon displays correctly
- [ ] Label text is properly styled
- [ ] Component is clickable
- [ ] Keyboard navigation works
- [ ] Accessibility attributes are correct
