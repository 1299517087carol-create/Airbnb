---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=234-2568&m=dev
facts_complete: true
open_questions: 0
---

# Chip Component Plan

## Overview
A chip component for displaying selectable tags or filters with multiple states.

## Design Specifications

### Base Size
- Width: 59px (default)
- Height: 40px
- Border radius: 50px (fully rounded)
- Padding: 20px horizontal, 10px vertical

### States and Colors

#### Default State
- Background: white (--color-surface)
- Border: 1px solid #DDDDDD (--color-border)
- Text: #222222 (--color-text)
- Font: 14px regular

#### Hover State
- Background: white (--color-surface)
- Border: 1px solid #222222 (--color-text)
- Text: #222222 (--color-text)

#### Pressed State
- Background: white (--color-surface)
- Border: 1px solid #222222 (--color-text)
- Text: #222222 (--color-text)
- Size: 53×36px (slightly smaller)

#### Focus State
- Outer border: 1px solid #222222 (--color-text)
- Inner border: 1px solid #222222 (--color-text)
- Background: white (--color-surface)
- Text: #222222 (--color-text)
- Size: 65×46px (larger to accommodate double border)

#### Select State
- Background: #222222 (--color-text)
- Border: 1px solid #222222 (--color-text)
- Text: #FFFFFF (--color-on-primary)

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Default border | #DDDDDD | --color-border | Neutral 03 |
| Hover/Pressed/Focus border | #222222 | --color-text | Shade 02 |
| Default text | #222222 | --color-text | Shade 02 |
| Selected background | #222222 | --color-text | Shade 02 |
| Selected text | #FFFFFF | --color-on-primary | Shade 01 |
| Background | #FFFFFF | --color-surface | White |

## Component API

```typescript
interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  selected?: boolean;
  onSelect?: () => void;
}
```

## Implementation Notes

1. **Interactive**: Chip is a button element for keyboard accessibility
2. **Selected state**: Controlled via `selected` prop
3. **Focus management**: Uses native button focus with custom styling
4. **Typography**: Uses 14px regular font (Body Copy/14pt Regular)

## Verification Checklist

- [ ] Default state renders correctly
- [ ] Hover state changes border color
- [ ] Pressed state changes border color
- [ ] Focus state shows double border effect
- [ ] Selected state changes background and text color
- [ ] Keyboard navigation works (Tab to focus, Space/Enter to select)
- [ ] Accessibility attributes are correct (role, aria-pressed)
