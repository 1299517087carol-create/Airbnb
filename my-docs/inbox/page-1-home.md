# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

## 1. What pages are you building?

- Page 1: Home
  - Address: /home
  - Tab title: Home
  - For: the first page people see, with a search bar, a list of stays and an FAQ section

## 2. Do you have a Figma link for each page?

- Page 1: https://www.figma.com/design/meQwAeSC8jTOPZovOfYLF1/Airbnb-UI-Kit--Community-?node-id=351-3022&m=dev

## 3. What sections does this page have?

**Page 1**

1. Header: logo on the left. In the middle a search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: "Become a Host", a globe icon, a menu button and my profile picture.
2. Hero: a big mountain and lake photo in the background with the title "Start Your Trip with Airbnb" in the middle. Under the title a white search bar with 4 fields: "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests", and a round search button on the right.
3. Where: the title "Where", then 8 stay cards, 4 in a row and 2 rows.
4. Recommended: the title "Recommended", then 4 stay cards, 4 in a row and 1 row.
5. FAQ: a light grey background. On the left the big title "Your questions, answered" and under it "Can't find what you're looking for? Visit our Help Center" where "Help Center" is underlined. On the right 6 accordion rows, all titled "What is AirCover?". The first one is open by default and shows the text "AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line." and an underlined link "Learn more about how AirCover protects your booking".

**Things the page shows** (stay cards)

- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91
- Groveland, California - Yosemite National Park - Oct 23 - 28 - $289 night - rating 4.91


## 4. What does each section do?

**Page 1**

- Header, logo: goes to /
- Header, search pill: nothing, just shows it
- Hero, search bar: I can type a place in "Where". When I press the search button, show only the stay cards with that place. If there are none, show "No stays found."
- Hero, "Check-in" / "Check-out" / "Who" fields: nothing, just show them
- Where and Recommended, a stay card: goes to /listing
- Where and Recommended, heart icon: turns full or empty when clicked. Not saved after the page reloads.
- FAQ, an accordion row: the row I click opens or closes. Only one row open at a time.
- FAQ, "Help Center" link: nothing, just shows it
- FAQ, "Learn more about how AirCover protects your booking" link: nothing, just shows it
- Header, "Become a Host" / globe icon / menu button / profile picture: nothing, just show them

## 5. Do you have design rules?

- Left and right page margin: 80px
- Space between sections: 80px
- Space between cards (gap): 56px
- Widest content: 1280px
- Cards in one row: 4 on a computer
- Other rules:
  - "Where" section: 8 stay cards, 4 in a row, 2 rows.
  - "Recommended" section: 4 stay cards, 4 in a row, 1 row.
  - FAQ section: a light grey background. Left column has the big title and the Help Center line. Right column has 6 accordion rows stacked.
  - All stay card images are grey boxes (#E0E0E0) with 12px rounded corners.
  - Computer only, 1440px wide.