---
kind: tokens
revision: 1
status: approved
source_url: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 468bb5d60be032cb40fa587ee14f3c174fbf746a91c1bb6d54b5bd529ae9e002
content_hash: d999e13529bb67fa2b97f98a5fa5793c3c811230991e0a46e700eed490f476d1
open_questions: 0
---
# Color Role Plan

Figma file/node: Airbnb UI Kit · Colors (245:3518)
Import date: 2026-11-19

Q: Color role mapping → A: Approved as recommended (chosen in chat)

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 (예: 0:1) | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White background for pages |
| surface | shade-01 | 245:3518 | #FFFFFF | White background for cards/panels |
| surface-raised | neutral-01 | 245:3518 | #F7F7F7 | Light gray for elevated elements |
| border | neutral-03 | 245:3518 | #DDDDDD | Default border color |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Emphasized border color |
| text | shade-02 | 245:3518 | #222222 | Primary text color |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary/muted text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text color |
| primary | primary-02 | 245:3518 | #FF385C | Primary buttons and links |
| primary-hover | primary-01 | 245:3518 | #F6475F | Primary hover state |
| primary-active | accent-02 | 245:3518 | #D03660 | Primary active/pressed state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | Text on primary background |
| danger | error-02 | 245:3518 | #C13515 | Error and destructive actions |
| success | discounts | 245:3518 | #008A05 | Success and positive actions |
| warning | accent-02 | 245:3518 | #D03660 | Warning messages |
| info | link | 245:3518 | #004CC4 | Informational messages and links |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 14.85:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.56:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.66:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 4.80:1 | pass |
| warning | surface | 4.80:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->
