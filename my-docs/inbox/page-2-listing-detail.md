# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
HOW TO USE THIS FILE
1. Put this file in my-docs/inbox/.
2. Write your answers after the colons ( : ) and on the empty lines. One thing per line.
3. Not sure? Leave it empty. The AI will ask you.
4. In the Qwen chat, ask: "Organize my documents into specs."

ANOTHER WAY: ONE FILE PER PAGE
You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.
- Write only the pages that are ready. Delete the empty blocks of the other pages
  (empty lines become questions, and the website waits until no questions are left).
  If the AI asks about other pages, choose "Leave it out for now".
- When the Figma of the next page is ready, copy this file, fill in only that page,
  put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."
  The AI reads only the new or changed files.
- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.
- Use a new page name and address. Don't use one you already have.

The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.
The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).
Don't write real names, phone numbers or passwords. Your site can become public.
-->

## 1. What pages are you building?

- Page 2: Listing Detail
  - Address: /listing
  - Tab title: Listing Detail
  - For: showing one stay with its photos, price, rooms, offers and reviews

## 2. Do you have a Figma link for each page?

- Page 2: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=351-3022&m=dev

## 3. What sections does this page have?

Listing Detail

1. Header: same as the Home page. Logo on the left. In the middle a search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: "Become a Host", a globe icon, a menu button and my profile picture.
2. Title row: on the left the big title "Entire guest suite in Groveland, California" and under it "12 guests - 4 bedrooms - 4 beds - 3 baths". On the right two buttons: "Share" and "Save".
3. Photo gallery: 1 big photo box on the left and 2 smaller photo boxes stacked on the right. A "Show more" button at the bottom right of the gallery.
4. Booking card: a white card with a border on the right side of the page. It shows "$289 night", then 3 boxes in a row: "CHECK-IN" / "Add dates", "CHECKOUT" / "Add dates", "GUESTS" / "1 guest". Then a black "Reserve" button. Then the text "You won't be charged yet". Then 4 price lines: "500 x 5 nights" / "$1,445", "Long stay discount" / "-$100", "Cleaning fee" / "$85", "Service fee" / "$229". Then a bold total line "Total before taxes" / "$1,659".
5. Container: 5 offer items, each with an icon and a title and a small text:
   - "Great check-in experience" / "Recent guests gave the check-in process a 5-star rating."
   - "Dedicated workspace" / "A room set up for working."
   - "Self check-in" / "Check yourself in with the keypad."
   - "Free cancellation for 48 hours."
   - “Stay with Shin”/““10 years hosting”
6. Bedroom: the title "Where you'll sleep" and 1 card: a bed icon, "Bedroom 1", "Queen bed".
7. What this place offers: the title "What this place offers" and a 2-column list of 12 items, each with an icon: "Kitchen", "Wifi", "TV", "Free parking on premises", "Hot tub", "Air conditioning", "Washer", "Dryer", "Smoke alarm", "Carbon monoxide alarm", "First aid kit", "Fire extinguisher".
8. Other Rooms: the title "Other Rooms" and 4 room cards in a row. Each card has a grey image box, a bed icon and the text "Bedroom 1" and "Queen bed".
9. Reviews: the title "Reviews" and a bold line "4.91 out of 5 stars - 12 reviews". Then 4 rating rows, each with a label and a grey progress bar: "Cleanliness" 5, "Accuracy" 5, "Communication" 5, "Location" 5. 2 review cards per row, 2 rows in total. Each card has a round avatar, a name, a date, 5 stars, and the text "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
10. Footer: a light grey background with the text "© 2026 Airbnb, Inc. - Privacy - Terms - Sitemap"

**Things the page shows** (room cards in "Other Rooms")

- Bedroom 1 - Queen bed
- Bedroom 1 - Queen bed
- Bedroom 1 - Queen bed
- Bedroom 1 - Queen bed

## 4. What does each section do?

Listing Detail

- Header, logo: goes to /
- Header, search pill: nothing, just shows it
- Header, "Become a Host" / globe icon / menu button / profile picture: nothing, just show them
- Title row, "Share" button: nothing, just shows it
- Title row, "Save" button: turns filled or empty when clicked. Not saved after the page reloads.
- Photo gallery, "Show more": nothing, just shows it
- Booking card, "Reserve" button: shows "Thanks! This is a demo - no booking was made."
- Booking card, "CHECK-IN" / "CHECKOUT" / "GUESTS" fields: nothing, just show them
- Booking card, price lines ("500 x 5 nights", "Long stay discount", "Cleaning fee", "Service fee", "Total before taxes"): nothing, just show them
- Host row: nothing, just shows it
- Highlights, an offer item: nothing, just shows it
- Bedroom, "Bedroom 1" card: nothing, just shows it
- What this place offers, an item: nothing, just shows it
- Other Rooms, a room card: nothing, just shows it
- Reviews, rating rows and review cards: nothing, just shows them
- Footer links: nothing, just shows them

## 5. Do you have design rules?

- Left and right page margin: 80px
- Space between sections: 80px
- Space between cards (gap): 56px
- Widest content: 1280px
- Cards in one row: 4 on a computer
- Other rules:
  - Photo gallery: 1 big photo box on the left, 2 smaller photo boxes stacked on the right.
  - The title row and the booking card sit side by side. The booking card is about 360px wide and stays on the right.
  - "What this place offers": 2 columns.
  - "Other Rooms": 4 room cards in a row.
  - "Reviews": rating rows stacked, review cards 2 in a row. 2 rows
  - Computer only, 1440px wide.