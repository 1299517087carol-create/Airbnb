---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=238-2309&m=dev
facts_complete: true
open_questions: 0
---

# Link Implementation Plan

> Update the existing Link component to match the Airbnb Figma design.

## 1. Request and Rules

- Requested work: Implement Link component from Airbnb Figma UI Kit
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/timestamp: Airbnb UI Kit · 238:2309 (Links) · 2026-11-19
- Target code/token version: Current tokens.css

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Text link for navigation | Goes to another page | Confirmed |
| Clickable area | Full text bounds | Entire text is clickable | Confirmed |
| Click behavior | Native anchor element | Standard link navigation | Confirmed |
| Keyboard/focus scope | Focus state shows border | :focus-visible shows underline border | Confirmed |
| Disabled behavior | No href, aria-disabled | Native disabled behavior | Confirmed |

## 3. Existing Component and Change Scope

- Existing component: `src/components/Link/Link.tsx`, `.css`, `.stories.tsx`
- Existing props: `variant` (default/inline), `size` (sm/md), `disabled`, `external`, `children`
- Changes needed: Update colors to match Figma, add focus border style
- Files to change: `Link.css`
- No breaking changes to existing API

## 4. Nested Parts

No nested Figma instances. The Link is a standalone component with optional icon.

## 5. Figma States/Sizes List

### Subtle Link

| Figma Node / Combo | Read basis | Event or state | Applied to | Different from base | Icon | Code API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2310: Default, Small, Icon=Off | read | default | root | text #222222, underline | no | :default | confirmed |
| 238:2325: Default, Medium, Icon=Off | read | default | root | text #222222, no underline | no | :default | confirmed |
| 238:2314: Default, Medium, Icon=On | read | default | root | text #222222, arrow icon | yes | :default | confirmed |
| 238:2312: Focus, Small, Icon=Off | read | focus | root | border #222222 | no | :focus-visible | confirmed |
| 238:2327: Focus, Medium, Icon=Off | read | focus | root | border #222222 | no | :focus-visible | confirmed |
| 238:2319: Focus, Medium, Icon=On | read | focus | root | border #222222, arrow icon | yes | :focus-visible | confirmed |

### Legal Link

| Figma Node / Combo | Read basis | Event or state | Applied to | Different from base | Icon | Code API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2329: Default, Small, Legal | read | default | root | text #004CC4 | no | :default | confirmed |
| 238:2331: Focus, Small, Legal | read | focus | root | border #004CC4 | no | :focus-visible | confirmed |

Size mapping:
- Figma "Small" → existing size "sm" (12px font)
- Figma "Medium" → existing size "md" (14px font)

Type mapping:
- Figma "Subtle Link" → existing variant "default" (but color changes from primary to text)
- Figma "Legal Link" → needs new handling (uses --color-info)

## 6. Color/Alpha/Token Mapping

### Subtle Link (default variant)

| Element / State | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default text | #222222 | shade-02 | text | var(--color-text) | yes | Dark text |
| Focus border | #222222 | shade-02 | text | var(--color-text) | yes | Underline border |

### Legal Link

| Element / State | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default text | #004CC4 | link | info | var(--color-info) | yes | Blue link |
| Focus border | #004CC4 | link | info | var(--color-info) | yes | Blue underline border |

## 7. Icons/Assets

| Asset | Source | Size/color | States | Confirmed |
|---|---|---|---|---|
| Keyboard arrow right | SVG from Figma | 16×16, stroke #222222 | Icon=On states | yes |

```svg
<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
  <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

## 8. Public API

| prop | Basis | Default | Behavior | Keyboard/disabled | Confirmed |
|---|---|---|---|---|---|
| variant | Figma Type | default | default (subtle) / inline | - | yes |
| size | Figma Size | md | sm (12px) / md (14px) | - | yes |
| disabled | HTML attribute | false | Removes href, adds aria-disabled | :disabled styles | yes |
| external | - | false | Opens in new window | - | yes |
| children | - | - | Link text | - | yes |
| href | HTML attribute | - | Link URL | - | yes |

Note: The existing API uses `variant="default"` for subtle links. Legal links will need a separate prop or variant. For now, keeping the existing API and updating colors.

## 9. Q&A

All questions resolved:
- Subtle Link uses --color-text (#222222) instead of --color-primary
- Legal Link uses --color-info (#004CC4)
- Focus state uses border-bottom instead of outline
- Small size has underline by default, Medium does not (unless hover)

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state appearance | Correct text color | Storybook visual | Screenshot |
| All variants render | 2 variants × 2 sizes | Matrix story | Visual |
| Focus state | Border underline | CSS :focus-visible | Dev tools |
| Click behavior | Navigates to href | Click test | Navigation |
| Disabled state | No href, not clickable | aria-disabled | Click test |
| Keyboard navigation | Tab/focus works | Tab key | Visual |
| Type check | No errors | pnpm typecheck | Pass |
| Guard checks | No new errors | pnpm ds:guard | Pass |

Required commands: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- Plan summarizes Link component from Airbnb Figma
- Subtle Link uses dark text (#222222), Legal Link uses blue (#004CC4)
- Focus state shows border underline
- Sizes: sm (12px), md (14px)
- No breaking API changes
