# Spec: Weekend Stays

## User stories

### Story 1 — Browse weekend stays (Priority: P1)

As a city dweller looking for a weekend escape, I want to find and book a weekend stay so that I can get away for the weekend.

Why P1: This is the core purpose of the site — without browsing stays, there is nothing to do.

Acceptance scenarios:

1. Given the Home page is showing stay cards, When the user types a place name in the search box, Then only cards whose place matches are shown.
2. Given the Home page is showing stay cards, When the user types a word that matches no stay, Then the page shows "No stays found."
3. Given the Home page is showing stay cards, When the user clicks a stay card, Then the user goes to the Stay details page for that stay.

### Story 2 — View stay details (Priority: P1)

As a city dweller looking for a weekend escape, I want to see the details of a stay so that I can decide whether to reserve it.

Why P1: Without seeing details, the user cannot make a booking decision.

Acceptance scenarios:

1. Given the user clicked a stay card on the Home page, When the Stay details page loads, Then the page shows the stay's picture, place, dates, price, rating, and a "Reserve" button.
2. Given the user is on the Stay details page, When the user clicks "Reserve", Then the page shows "Thanks! This is a demo — no booking was made."

## Edge cases

- Search with no match: shows "No stays found."
- Stay with no picture: shows the card without a picture.

## Functional requirements

- FR-001: The site MUST show a list of weekend stays on the Home page.
- FR-002: Users MUST be able to search stays by place name.
- FR-003: Users MUST be able to click a stay card to see its details.
- FR-004: The Stay details page MUST show the stay's picture, place, dates, price, rating, and a "Reserve" button.
- FR-005: The "Reserve" button MUST show a demo message: "Thanks! This is a demo — no booking was made."

## Key entities

- Stay: place, dates, price per night, rating, picture

## Success criteria

- SC-001: The user can see a list of stays on the Home page.
- SC-002: The user can search stays by place name and see filtered results.
- SC-003: The user can click a stay card and see its details.
- SC-004: The user can click "Reserve" and see a demo confirmation message.

## Clarifications

### Session 2026-12-10

- Q: What is the name of your project? → A: Weekend Stays (chosen in chat)
- Q: What is your project in one sentence? → A: Browse and book weekend stays (chosen in chat)
- Q: Who is the main user? → A: City dwellers looking for a weekend escape (chosen in chat)
- Q: What do they want to do? → A: Find and book a weekend stay (chosen in chat)
- Q: What 3 words describe the mood? → A: Clean, warm, inviting (chosen in chat)
- Q: How should the website talk? → A: Friendly and simple (chosen in chat)
- Q: What is out of scope? → A: User accounts and login (chosen in chat)
- Q: What stays to show? → A: Sample stays — Gangneung $89/night, Jeonju $64/night, Busan $72/night (chosen in chat)
- Q: Home page sections? → A: Header, Hero, Stay list, Footer (chosen in chat)
- Q: What is page 2? → A: Stay details (/stay) (chosen in chat)
- Q: What does Reserve do? → A: Shows a demo message (chosen in chat)
- Q: What are 3–5 rules your project follows? → A: Simple and fast — browsing and booking should be quick, 3 clicks or fewer (chosen in chat)
- Q: Figma file link? → A: Will add it later (chosen in chat)
- Q: What color or style signals the main action? → A: Come from Figma (chosen in chat)
- Q: What color or style is used for text? → A: Come from Figma (chosen in chat)
