---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=238-2188&m=dev
facts_complete: true
open_questions: 0
scope_nodes: [238:2189, 238:2203, 238:2223, 238:2191, 238:2209, 238:2225, 238:2193, 238:2215, 238:2227, 238:2237, 238:2240, 238:2253, 238:2195, 238:2221, 238:2229, 238:2197, 238:2231, 238:2247]
---

# Button Secondary Variant Plan

## Scope
- Variant: secondary only
- Sizes: Full Width (520×47), Small (91×48)
- Icon support: yes (16×16 camera icon)
- States: Default, Hover, Pressed, Focus, Disabled, Loading

## Design Specifications

### Colors
| State | Background | Text/Icon | Border | Notes |
|-------|-----------|-----------|--------|-------|
| Default | #222222 (--color-text) | #FFFFFF (--color-on-primary) | transparent | Dark solid button |
| Hover | #5E5E5E (neutral-08) | #FFFFFF (--color-on-primary) | transparent | Lighter dark |
| Pressed | #717171 (neutral-07) | #FFFFFF (--color-on-primary) | transparent | Even lighter |
| Focus | #222222 (--color-text) | #FFFFFF (--color-on-primary) | #D3D3D3 (neutral-04) | Dark bg with light border |
| Disabled | #DDDDDD (--color-border) | #FFFFFF (--color-on-primary) | transparent | Light gray |
| Loading | #DDDDDD (--color-border) | (hidden) | transparent | Shows ellipses animation |

### Sizes
- Full Width: 520×47, font-size 16px (Body Copy/16pt Semibold)
- Small: 91×48, font-size 13px (Body Copy/13pt Semibold)

### Icon
- Size: 16×16
- Position: right of text (gap 8px)
- SVG: Camera icon (white fill)
- Only shown when hasIcon=true

### Focus State
- Border: 1px solid #D3D3D3 (neutral-04)
- No outline (border serves as focus indicator)
- Size increases to 528×55 (Full Width) and 99×56 (Small) to accommodate border

### Loading State
- Background: #DDDDDD (--color-border)
- Shows animated ellipses (3 dots)
- Text is hidden
- Ellipses SVG: 36×8, colors #EBEBEB and #FFFFFF

## Implementation

### CSS Changes
Update `.ds-button--secondary` styles:
```css
.ds-button--secondary {
  background: var(--color-text);
  color: var(--color-on-primary);
  border: var(--border-width-thin) solid transparent;
}

.ds-button--secondary:hover:not(:disabled) {
  background: var(--color-neutral-08);
}

.ds-button--secondary:active:not(:disabled) {
  background: var(--color-neutral-07);
}

.ds-button--secondary:focus-visible {
  background: var(--color-text);
  border-color: var(--color-neutral-04);
  outline: none;
}

.ds-button--secondary:disabled {
  background: var(--color-border);
  color: var(--color-on-primary);
}

.ds-button--secondary.ds-button--loading {
  background: var(--color-border);
}
```

### Icon Support
- Icon is already supported via `hasIcon` prop
- Need to ensure icon color is white (--color-on-primary) for secondary variant
- Icon SVG: Camera icon (will be added to Icon component or inline)

### Loading State
- Already implemented with ellipses animation
- Need to ensure it works with secondary variant

## Q&A
- Q: Focus border color #D3D3D3 (neutral-04) is not in semantic tokens → A: Use neutral-04 directly in CSS (chosen in chat)

## Verification
- [ ] Default state: dark background, white text
- [ ] Hover state: lighter dark background
- [ ] Pressed state: even lighter dark background
- [ ] Focus state: dark background with light border
- [ ] Disabled state: light gray background
- [ ] Loading state: light gray background with animated ellipses
- [ ] Icon support: camera icon appears when hasIcon=true
- [ ] Sizes: Full Width (520px) and Small (91px) render correctly
- [ ] All states work for both sizes
- [ ] All states work with and without icon
