---
kind: page
site: WeekendStays
revision: 4
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png
facts_complete: true
open_questions: 0
---

# Weekend Stays — Website Assembly Plan

## Pages

| Page | Path | Tab title | Evidence |
|---|---|---|---|
| Home | / | Weekend Stays | spec plan.md; my-website/figma/Home.png |
| StayDetails | /stay | Stay details · Weekend Stays | spec plan.md |

## Catalog

| Part | Status | Hashes |
|---|---|---|
| Text | starter | code 6a49… css 3324… dep 4642… tokens 2250… |
| Search | starter | code 3585… css 5310… dep 0778… tokens 2250… |
| Card | stale (review unavailable) | code 4b54… css 5137… dep 4642… tokens 2250… |
| Button | stale (review unavailable) | code aafb… css 0184… dep 4642… tokens 2250… |
| Link | stale (review unavailable) | code 9f17… css fcbe… dep dcda… tokens 2250… |

## Home page (/)

### Sections

1. **Header** — Text (logo "Weekend Stays"), Link "Home" (href /), Link "About" (href /)
2. **Hero** — Text h1 "Find a quiet weekend", Text p "Small stays, two hours from the city.", Search, Button "Dates"
3. **Stay list** — 3 Card components (default variant, no pictures):
   - Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91
   - Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78
   - Busan, Korea · Dec 12–14 · $72 night · rating 4.85
4. **Footer** — Text "© 2026 Weekend Stays"

### Behavior

- Search: filters cards by place name. No match → "No stays found."
- Card click: goes to /stay
- Heart: toggles full/empty. Not saved after reload.

## StayDetails page (/stay)

### Sections

1. **Header** — same as Home
2. **Stay detail** — Text h1 (place name), Text p (dates), Text p (price per night), Text p (rating), Text p (description), Button "Reserve"
3. **Footer** — Text "© 2026 Weekend Stays"

### Behavior

- "Reserve" click: shows "Thanks! This is a demo — no booking was made."

## Q&A

| Q | A | Status |
|---|---|---|
| Header parts? | Text + Link (logo + "Home"/"About" links) | chosen in chat |
| Card pictures? | No pictures for now | chosen in chat |
| Card/Link/Button reviews? | Skipped — student has no access to pnpm ds:review | chosen in chat |

```page-spec
{
  "title": "Weekend Stays",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "225028e4e8095152d2e70868b3814666db484335a8dfefc18e34fc08975f6f71"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "225028e4e8095152d2e70868b3814666db484335a8dfefc18e34fc08975f6f71"
    },
    "Card": {
      "codeHash": "4b54c4226d3ae085371156f1d933e46de953136669e17ad69ef61a43f35637cb",
      "cssHash": "5137695d9fea0df2fca83ea3fdd1abe00261242f90dde7718c0345480f50bb47",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "225028e4e8095152d2e70868b3814666db484335a8dfefc18e34fc08975f6f71"
    },
    "Button": {
      "codeHash": "aafb8552933af6683b505feaa5d264ec1a313bc3aef8338f6a1fa8bf9bc4058e",
      "cssHash": "018458ea9167369169f18e2909af45be37ad04bf5313e26a58e53651729564c3",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "225028e4e8095152d2e70868b3814666db484335a8dfefc18e34fc08975f6f71"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "fcbcf24b19bd53cb71d39db1f0db90530a2514a7dc4efb714066e92c0ab44206",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "225028e4e8095152d2e70868b3814666db484335a8dfefc18e34fc08975f6f71"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Weekend Stays",
      "evidence": "spec plan.md; my-website/figma/Home.png",
      "responsive": "Desktop-first; cards in one row on wide screens, stack on narrow",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo",
              "component": "Text",
              "props": { "as": "h1", "variant": "title" },
              "children": ["Weekend Stays"],
              "states": ["default"]
            },
            {
              "id": "nav-home",
              "component": "Link",
              "props": { "href": "/", "size": "md" },
              "children": ["Home"],
              "states": ["default"]
            },
            {
              "id": "nav-about",
              "component": "Link",
              "props": { "href": "/", "size": "md" },
              "children": ["About"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Find a quiet weekend"],
              "states": ["default"]
            },
            {
              "id": "hero-subtitle",
              "component": "Text",
              "props": { "as": "p", "variant": "body", "tone": "secondary" },
              "children": ["Small stays, two hours from the city."],
              "states": ["default"]
            },
            {
              "id": "hero-search",
              "component": "Search",
              "props": { "size": "lg", "label": "Search stays by place name" },
              "states": ["default"]
            },
            {
              "id": "hero-dates",
              "component": "Button",
              "props": { "variant": "secondary", "size": "m" },
              "children": ["Dates"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stay-list",
          "items": [
            {
              "id": "card-gangneung",
              "component": "Card",
              "props": { "title": "Gangneung, Korea", "subtitle": "Nov 28–30", "price": "$89", "rating": 4.91 },
              "states": ["default"]
            },
            {
              "id": "card-jeonju",
              "component": "Card",
              "props": { "title": "Jeonju, Korea", "subtitle": "Dec 5–7", "price": "$64", "rating": 4.78 },
              "states": ["default"]
            },
            {
              "id": "card-busan",
              "component": "Card",
              "props": { "title": "Busan, Korea", "subtitle": "Dec 12–14", "price": "$72", "rating": 4.85 },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-text",
              "component": "Text",
              "props": { "as": "p", "variant": "body-sm", "tone": "secondary" },
              "children": ["© 2026 Weekend Stays"],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flexDirection": "column", "minHeight": "100vh" },
        "stay-list": { "display": "grid", "gridTemplateColumns": "repeat(3, 1fr)", "gap": "24px" }
      },
      "media": [
        { "minWidth": 768, "layout": { "stay-list": { "gridTemplateColumns": "1fr" } } }
      ]
    },
    {
      "name": "StayDetails",
      "path": "/stay",
      "title": "Stay details · Weekend Stays",
      "evidence": "spec plan.md",
      "responsive": "Single column on all viewports",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo",
              "component": "Text",
              "props": { "as": "h1", "variant": "title" },
              "children": ["Weekend Stays"],
              "states": ["default"]
            },
            {
              "id": "nav-home",
              "component": "Link",
              "props": { "href": "/", "size": "md" },
              "children": ["Home"],
              "states": ["default"]
            },
            {
              "id": "nav-about",
              "component": "Link",
              "props": { "href": "/", "size": "md" },
              "children": ["About"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stay-detail",
          "items": [
            {
              "id": "stay-place",
              "component": "Text",
              "props": { "as": "h2", "variant": "title" },
              "children": ["Gangneung, Korea"],
              "states": ["default"]
            },
            {
              "id": "stay-dates",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Nov 28–30"],
              "states": ["default"]
            },
            {
              "id": "stay-price",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["$89 night"],
              "states": ["default"]
            },
            {
              "id": "stay-rating",
              "component": "Text",
              "props": { "as": "p", "variant": "body" },
              "children": ["Rating: 4.91"],
              "states": ["default"]
            },
            {
              "id": "reserve-btn",
              "component": "Button",
              "props": { "variant": "primary", "size": "l" },
              "children": ["Reserve"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-text",
              "component": "Text",
              "props": { "as": "p", "variant": "body-sm", "tone": "secondary" },
              "children": ["© 2026 Weekend Stays"],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {
        "root": { "display": "flex", "flexDirection": "column", "minHeight": "100vh" }
      },
      "media": []
    }
  ]
}
```
