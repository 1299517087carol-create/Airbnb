# Plan

## Design system (Storybook)

### Brand

- Figma file: [NEEDS CLARIFICATION: What is your Figma file link?]
- Mood words: Clean, warm, inviting

### Token intent

- Main action: [NEEDS CLARIFICATION: What color or style signals the main action?]
- Text: [NEEDS CLARIFICATION: What color or style is used for text?]
- Notes from the documents: Colors and fonts come from your Figma file.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| NavigationBar | Header with logo and nav links | Story 1, Story 2 |
| Search | Search box to filter stays by place name | Story 1, FR-002 |
| Card | Stay cards showing place, dates, price, rating, picture | Story 1, FR-001 |
| Button | "Reserve" button on Stay details | Story 2, FR-005 |
| Text | Headings, labels, body text | All stories |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Weekend Stays | Showing stays you can book this weekend | Story 1, FR-001, FR-002 |
| StayDetails | /stay | Stay details · Weekend Stays | Showing one stay with its price and rating | Story 2, FR-004, FR-005 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | NavigationBar | logo text "Weekend Stays", links "Home" and "About" |
| Hero | Search, Text, Button | title "Find a quiet weekend", text "Small stays, two hours from the city.", search box, "Dates" button |
| Stay list | Card | 3 stay cards (picture, place, dates, price, rating, heart) |
| Footer | Text | "© 2026 Weekend Stays" |

#### StayDetails (/stay)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | NavigationBar | logo text "Weekend Stays", links "Home" and "About" |
| Stay detail | Card, Button, Text | large picture, place name, dates, price per night, rating, description, "Reserve" button |
| Footer | Text | "© 2026 Weekend Stays" |

### Data and actions

- Home, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."
- Home, a stay card: goes to /stay
- Home, heart: turns full or empty when clicked. Not saved after the page reloads.
- Stay details, "Reserve" button: shows "Thanks! This is a demo — no booking was made."

### Stay data

- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
- Busan, Korea · Dec 12–14 · $72 night · rating 4.85 · picture stay-3.jpg
