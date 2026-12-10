---
kind: component
component: UnderlineTabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=229-2214&m=dev
facts_complete: true
open_questions: 0
---

# UnderlineTabs Component Plan

## Overview
The UnderlineTabs component is a tab navigation component with an underline indicator. It supports:
- Optional icon (24×24px)
- Optional underline indicator (Line=On/Off)
- Multiple states: Default, Hover, Pressed, Focus
- Text label with semibold font weight

## Design Specifications

### Structure
- Icon (optional): 24×24px, positioned at top
- Text label: 14px semibold font
- Underline indicator (optional): 2px height, full width
- Gap between elements: 8px (icon to text), 16px (text to underline)

### States and Colors

#### Default State
- **Line=On, Icon=On**: Text #222222 (--color-text), Underline #222222 (--color-text)
- **Line=On, Icon=Off**: Text #222222 (--color-text), Underline #222222 (--color-text)
- **Line=Off, Icon=On**: Text #717171 (--color-text-secondary)
- **Line=Off, Icon=Off**: Text #717171 (--color-text-secondary)

#### Hover State
- **Line=On, Icon=On**: Text #222222 (--color-text), Underline #D3D3D3 (--color-neutral-04)
- **Line=On, Icon=Off**: Text #B0B0B0 (--color-neutral-06), Underline #B0B0B0 (--color-neutral-06)
- **Line=Off, Icon=On**: Text #717171 (--color-text-secondary)
- **Line=Off, Icon=Off**: Text #B0B0B0 (--color-neutral-06)

#### Pressed State
- **Line=On, Icon=On**: Text #222222 (--color-text), Underline #D3D3D3 (--color-neutral-04)
- **Line=On, Icon=Off**: Text #B0B0B0 (--color-neutral-06), Underline #B0B0B0 (--color-neutral-06)
- **Line=Off, Icon=On**: Text #717171 (--color-text-secondary)
- **Line=Off, Icon=Off**: Text #B0B0B0 (--color-neutral-06)

#### Focus State
- All variants: Border #222222 (--color-text), inner border #D3D3D3 (--color-neutral-04)
- Focus ring: 2px solid #222222 (--color-text)

### Typography
- Font: SF Pro
- Size: 14px
- Weight: Semibold (590)
- Line height: 100%

### Icon
- Size: 24×24px
- Color: #222222 (--color-text) for Line=On, #717171 (--color-text-secondary) for Line=Off
- SVG: Dome icon (provided in facts)

## Component API

```typescript
interface UnderlineTabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

interface UnderlineTabsProps {
  items: UnderlineTabItem[];
  defaultTab?: string;
  onTabChange?: (id: string) => void;
  showLine?: boolean; // Line=On/Off
  label?: string;
}
```

## Implementation Notes

1. **Line Property**: Controls whether the underline indicator is shown
   - Line=On: Shows underline indicator
   - Line=Off: No underline indicator

2. **Icon Property**: Optional icon above the text label
   - Icon=On: Shows 24×24px icon
   - Icon=Off: No icon

3. **State Management**: Uses roving tabindex pattern for keyboard navigation
   - Arrow keys (←→) navigate between tabs
   - Home/End keys jump to first/last tab
   - Tab key enters/exits tab list

4. **Accessibility**: 
   - Uses ARIA tabs pattern
   - Proper focus management
   - Keyboard navigation support

## Token Mapping

| Element | Figma Value | Token | Notes |
|---------|-------------|-------|-------|
| Text (active) | #222222 | --color-text | Shade 02 |
| Text (inactive) | #717171 | --color-text-secondary | Neutral 07 |
| Text (hover/pressed) | #B0B0B0 | --color-neutral-06 | Neutral 06 |
| Underline (active) | #222222 | --color-text | Shade 02 |
| Underline (hover/pressed) | #D3D3D3 | --color-neutral-04 | Neutral 04 |
| Focus border | #222222 | --color-text | Shade 02 |
| Focus inner border | #D3D3D3 | --color-neutral-04 | Neutral 04 |

## Verification Checklist

- [ ] Default state renders correctly for all Line/Icon combinations
- [ ] Hover state changes colors appropriately
- [ ] Pressed state changes colors appropriately
- [ ] Focus state shows focus ring
- [ ] Icon displays correctly when present
- [ ] Underline indicator shows/hides based on Line property
- [ ] Keyboard navigation works (arrow keys, Home, End)
- [ ] Tab content switches correctly
- [ ] Disabled tabs are not interactive
- [ ] Accessibility attributes are correct
