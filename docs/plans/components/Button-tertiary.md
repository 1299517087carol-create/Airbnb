---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=238-2256&m=dev
facts_complete: true
open_questions: 0
scope_nodes: [238:2271, 238:2273, 238:2285, 238:2275, 238:2277, 238:2288, 238:2279, 238:2281, 238:2291, 238:2283, 238:2294, 238:2296, 238:2257, 246:6117, 238:2307, 238:2259, 238:2265, 238:2299]
---

# Button Tertiary Variant Plan

## Scope
- Variant: tertiary only
- Sizes: Full Width (520×47), Small (91×48)
- Icon support: yes (16×16 icon)
- States: Default, Hover, Pressed, Focus, Disabled, Loading

## Design Specifications

### Colors
| State | Background | Text/Icon | Border | Notes |
|-------|-----------|-----------|--------|-------|
| Default | transparent | #222222 (--color-text) | #222222 (--color-text) | Outlined button |
| Hover | rgba(34,34,34,0.05) | #222222 (--color-text) | #222222 (--color-text) | Light tint |
| Pressed | rgba(34,34,34,0.05) | #222222 (--color-text) | #222222 (--color-text) | Light tint |
| Focus | rgba(34,34,34,0.05) | #222222 (--color-text) | #222222 (--color-text) | Light tint |
| Disabled | #DDDDDD (--color-border) | #FFFFFF (--color-on-primary) | transparent | Light gray |
| Loading | #DDDDDD (--color-border) | (hidden) | transparent | Shows ellipses |

### Sizes
- Full Width: 520×47, font-size 16px (Body Copy/16pt Semibold)
- Small: 91×48, font-size 13px (Body Copy/13pt Semibold)

### Icon
- Size: 16×16
- Position: left of text (gap 8px)
- Only shown when hasIcon=true

### Loading State
- Background: #DDDDDD (--color-border)
- Shows animated ellipses (3 dots)
- Text is hidden

## Token Issue

The Figma design uses `rgba(34,34,34,0.05)` for hover/pressed/focus states. This is not available as a semantic token.

**Options:**
1. Use `--color-neutral-01` (#F7F7F7) - visually similar, already implemented
2. Create a new semantic token `--color-surface-hover` = rgba(34,34,34,0.05)
3. Use the value directly in CSS (blocked by guard)

## Q&A
- Q: How to handle rgba(34,34,34,0.05) for hover/pressed/focus states? → A: Pending approval

## Verification
- [ ] Default state: transparent background, dark border and text
- [ ] Hover state: light tinted background
- [ ] Pressed state: light tinted background
- [ ] Focus state: light tinted background
- [ ] Disabled state: light gray background, white text
- [ ] Loading state: light gray background with animated ellipses
- [ ] Icon support: icon appears when hasIcon=true
- [ ] Sizes: Full Width (520px) and Small (91px) render correctly
- [ ] All states work for both sizes
- [ ] All states work with and without icon
