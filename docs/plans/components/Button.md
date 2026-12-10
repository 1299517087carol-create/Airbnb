---
kind: component
components: [Button]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
facts_complete: true
open_questions: 0
---

# Button Implementation Plan

> Update the existing Button component to match the Airbnb Figma design for all 4 variants: primary, secondary, outline, tertiary.

## 1. Request and Rules

- Requested work: Implement 4 Button variants from Airbnb Figma UI Kit
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/timestamp: Airbnb UI Kit · 238:2153 (primary), 238:2256 (secondary), 238:2188 (outline), 238:2309 (tertiary) · 2026-11-19
- Target code/token version: Current tokens.css with gradient tokens

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Interactive button element | Triggers actions, submits forms, navigates | Confirmed |
| Clickable area | Full button bounds | Entire button is clickable | Confirmed |
| Click/selection behavior | Native button element | Standard button click behavior | Confirmed |
| Keyboard/focus scope | Focus state shows dark bg + border | :focus-visible shows focus ring | Confirmed |
| Disabled behavior | Disabled state has #DDDDDD bg | Native disabled attribute | Confirmed |

## 3. Existing Component and Change Scope

- Existing component: `src/components/Button/Button.tsx`, `.css`, `.stories.tsx`
- Existing props: `variant` (primary/secondary/outline/tertiary), `size` (l/m/s), `hasIcon`, `children`
- Changes needed: Update CSS to match Figma design, add gradient backgrounds for primary, update sizes/states
- Files to change: `Button.css`, `Button.stories.tsx`
- No breaking changes to existing API

## 4. Nested Parts

No nested Figma instances. The Button is a standalone component.

## 5. Figma States/Sizes List

### Primary Button (238:2153)

| Figma Node / Combo | Read basis | Event or state | Applied to | Different from base | Icon | Code API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2164: Default, Full Width | read | default | root | gradient-primary-buttons-5 | no | :default | confirmed |
| 238:2166: Default, Small | read | default | root | gradient-primary-buttons-6 | no | :default | confirmed |
| 238:2154: Hover, Full Width | read | hover | root | gradient-primary-buttons-1 | no | :hover | confirmed |
| 238:2156: Hover, Small | read | hover | root | gradient-primary-buttons-2 | no | :hover | confirmed |
| 238:2160: Pressed, Full Width | read | active | root | gradient-primary-buttons-3 | no | :active | confirmed |
| 238:2162: Pressed, Small | read | active | root | gradient-primary-buttons-4 | no | :active | confirmed |
| 238:2180: Focus, Full Width | read | focus | root | dark bg #222222, border #D3D3D3 | no | :focus-visible | confirmed |
| 238:2183: Focus, Small | read | focus | root | dark bg #222222, border #D3D3D3 | no | :focus-visible | confirmed |
| 238:2186: Disabled, Full Width | read | disabled | root | bg #DDDDDD | no | :disabled | confirmed |
| 238:2158: Disabled, Small | read | disabled | root | bg #DDDDDD | no | :disabled | confirmed |
| 238:2168: Loading, Full Width | read | loading | root | bg #DDDDDD, ellipses animation | no | loading prop | confirmed |
| 238:2174: Loading, Small | read | loading | root | bg #DDDDDD, ellipses animation | no | loading prop | confirmed |

### Secondary, Outline, Tertiary Buttons

These variants use standard semantic tokens without gradients:
- **Secondary**: surface-raised bg, text color, border
- **Outline**: transparent bg, border-strong border, text color  
- **Tertiary**: transparent bg, no border, text color

Size mapping:
- Figma "Full Width" → existing size "l" (large)
- Figma "Small" → existing size "s" (small)

## 6. Color/Alpha/Token Mapping

### Primary Button

| Element / State | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default bg (Full Width) | gradient | - | - | var(--gradient-primary-buttons-5) | yes | Gradient token |
| Default bg (Small) | gradient | - | - | var(--gradient-primary-buttons-6) | yes | Gradient token |
| Hover bg (Full Width) | gradient | - | - | var(--gradient-primary-buttons-1) | yes | Gradient token |
| Hover bg (Small) | gradient | - | - | var(--gradient-primary-buttons-2) | yes | Gradient token |
| Pressed bg (Full Width) | gradient | - | - | var(--gradient-primary-buttons-3) | yes | Gradient token |
| Pressed bg (Small) | gradient | - | - | var(--gradient-primary-buttons-4) | yes | Gradient token |
| Focus bg | #222222 | shade-02 | text | var(--color-text) | yes | Dark background |
| Focus border | #D3D3D3 | neutral-04 | - | var(--color-neutral-04) | yes | Used directly for focus border |
| Disabled bg | #DDDDDD | neutral-03 | border | var(--color-border) | yes | Light gray |
| Text/icon | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | yes | White text |

### Secondary Button

| Element | Figma value | primitive | semantic | CSS value | Match |
|---|---|---|---|---|---|
| bg | #F7F7F7 | neutral-01 | surface-raised | var(--color-surface-raised) | yes |
| text | #222222 | shade-02 | text | var(--color-text) | yes |
| border | #DDDDDD | neutral-03 | border | var(--color-border) | yes |

### Outline Button

| Element | Figma value | primitive | semantic | CSS value | Match |
|---|---|---|---|---|---|
| bg | transparent | - | - | transparent | yes |
| text | #222222 | shade-02 | text | var(--color-text) | yes |
| border | #C2C2C2 | neutral-05 | border-strong | var(--color-border-strong) | yes |

### Tertiary Button

| Element | Figma value | primitive | semantic | CSS value | Match |
|---|---|---|---|---|---|
| bg | transparent | - | - | transparent | yes |
| text | #222222 | shade-02 | text | var(--color-text) | yes |
| border | transparent | - | - | transparent | yes |

## 7. Icons/Assets

| Asset | Source | Size/color | States | Confirmed |
|---|---|---|---|---|
| Loading ellipses | SVG from Figma | 36×8, #EBEBEB + white | Loading state | yes |

```svg
<svg width="36" height="8" viewBox="0 0 36 8" fill="none">
  <circle cx="4" cy="4" r="4" fill="#EBEBEB"/>
  <circle cx="18" cy="4" r="4" fill="white"/>
  <circle cx="32" cy="4" r="4" fill="white"/>
</svg>
```

## 8. Public API

| prop | Basis | Default | Behavior | Keyboard/disabled | Confirmed |
|---|---|---|---|---|---|
| variant | Figma Type | primary | primary/secondary/outline/tertiary | - | yes |
| size | Figma Size | m | l/m/s maps to Full Width/Small | - | yes |
| hasIcon | Figma Icon | false | Show icon slot | - | yes |
| loading | Figma State | false | Show loading animation | disabled when loading | yes |
| disabled | HTML attribute | false | Native disabled | :disabled styles | yes |
| children | - | - | Button label | - | yes |
| onClick | HTML attribute | - | Click handler | keyboard accessible | yes |

## 9. Q&A

All questions resolved:
- Size mapping: Full Width → l, Small → s (confirmed by Figma dimensions)
- Focus border color #D3D3D3: Will use existing neutral-04 primitive directly in CSS
- Loading animation: Ellipses SVG from Figma, animated with CSS

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state appearance | Gradient bg, white text | Storybook visual | Screenshot |
| All variants render | 4 variants × 3 sizes | Matrix story | Visual |
| Hover/Active/Focus states | Correct gradients/colors | CSS pseudo-classes | Dev tools |
| Disabled state | #DDDDDD bg, not clickable | :disabled | Click test |
| Loading state | Ellipses animation | loading prop | Visual |
| Click behavior | onClick fires | play function | Test |
| Keyboard navigation | Tab/focus works | Tab key | Visual |
| Type check | No errors | pnpm typecheck | Pass |
| Guard checks | No new errors | pnpm ds:guard | Pass |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- Plan summarizes 4 Button variants from Airbnb Figma
- Primary uses gradient tokens, others use semantic tokens
- Sizes: l (Full Width), m (default), s (Small)
- States: default, hover, pressed, focus, disabled, loading
- No breaking API changes
