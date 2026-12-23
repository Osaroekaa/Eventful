# Eventful

Eventful is a responsive event-discovery and ticket-checkout app for finding events across Nigeria. I built it for the Guru Devs frontend internship entry assessment (reference GD/INT/FE-01).

-- **Live app:** https://eventful-beta-three.vercel.app/
-- **Repository:** https://github.com/Osaroekaa/Eventful

People can browse upcoming events, pick tickets, check out in three steps with a simulated payment, get an order reference, and find their orders again on My tickets.

> [!IMPORTANT]
> Eventful is a front-end project. It uses local mock event data, a mock API built with Next.js Route Handlers, and browser storage. There is no real payment provider and no real order backend. Never enter real card details.

## Stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS 4
- TanStack Query for loading events
- Plain React state for forms (no form library)
- Vitest for unit tests
- Deployed on Vercel

## Run it locally

Needs Node 20.9 or newer (developed on Node 26) and npm. No environment variables, secrets or paid services are used.

```bash
git clone https://github.com/Osaroekaa/Eventful.git
cd Eventful
npm install
npm run dev     # http://localhost:3000
```

Other commands:

```bash
npm run lint    # ESLint
npm run build   # production build
npm start       # run the production build
npx vitest run  # unit tests
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Browse, search, filter and sort upcoming events |
| `/events/[id]` | Event details and ticket selection |
| `/checkout` | Buyer details, review and simulated payment, one step at a time |
| `/orders/[reference]` | Order confirmation |
| `/tickets` | My tickets: every order placed in this browser |
| any other route | Friendly not-found page with a way back |

The mock API:

- `GET /api/events` returns upcoming events and accepts `?q=`, `?category=`, `?city=` and `?sort=date|price`.
- `GET /api/events/[id]` returns one event, or a 404 with a JSON error.
- Both wait 500 to 1000 ms before answering, and both return a 500 error when called with `?fail=1`.

## What I built

**Events page**
-- Grid of event cards: image, title, date and time (for example `Sun, 14 Feb 2027 · 6:00 PM`), venue and city, category, and the lowest price as `From ₦3,000` or `Free`. Sold-out events show a "Sold out" badge.
-- Search by title, filter by category and city, and sort by soonest date or lowest price. Filters combine, the page shows how many events match, and "Clear filters" resets everything.
-- Only upcoming events appear. Events that have already started or passed are hidden.
-- Loading (skeleton cards), empty (with "Clear filters") and error (a message plus "Try again") states.

**Event details**
-- Image, title, date and time, venue and city, organiser and description, with a "Back to events" link.
-- Each ticket type shows its price and how many are left. The quantity stepper goes from 0 up to the lower of the tickets left or 10. A sold-out ticket type cannot be selected.
-- A running total in naira, and a "Get tickets" button that stays disabled until at least one ticket is chosen.
-- An unknown event id shows a friendly "Event not found" message with a way back.

**Checkout**
-- A step indicator shows where the buyer is (for example "Step 2 of 3"). Free orders have two steps because they skip payment.
-- Step 1, details: full name, email and a Nigerian phone number. Each field has its own message beside it, the buyer cannot continue with errors, and focus moves to the first field with a problem. `0803 123 4567` and `+234 803 123 4567` are both accepted and stored in one format, `+2348031234567`.
-- Step 2, review: event, tickets and quantities, subtotal, a 3% service fee (rounded to the nearest naira, no fee on free tickets) and the total. The buyer can go back to edit details or change tickets.
-- Step 3, payment (simulated): a "Pay ₦…" button shows a loading state for about 2 seconds, then succeeds. It cannot be pressed twice. No card or payment details are ever asked for.

**Confirmation and My tickets**
-- The confirmation page shows an order reference such as `EVT-8F3K2Q`, the event, tickets and amount paid, with a link to My tickets. Refreshing the page keeps it.
-- Orders are listed on My tickets, newest first. With no orders, the page says so and links to Events.
-- Tickets bought in this browser reduce the number shown as left for that event.
-- The header (Eventful name, Events, My tickets and a count of tickets owned) appears on every page.

## Demo data

The catalogue is in `src/data/events.ts`: 13 events, of which 12 are upcoming and 1 is in the past (hidden from the list). It covers six categories (Music, Tech, Business, Comedy, Food, Art) and three cities (Calabar, Lagos, Abuja). It includes a free event (Calabar Waterfront Open-Air Concert), a sold-out event (Abuja Stand-Up Special), and events with one, two and three ticket types.

## Seeing the error state

Add `?fail=1` to the address. The app passes it on to its API calls, so the page shows the error message and a "Try again" button:

```text
https://eventful-beta-three.vercel.app/?fail=1
https://eventful-beta-three.vercel.app/events/lagos-devfest?fail=1
http://localhost:3000/?fail=1
```

"Try again" retries the request, and it keeps failing while `?fail=1` is in the address. Remove it to recover. You can also open `/api/events?fail=1` directly to see the 500 response.

## Browser storage

- `eventful:draft` in `sessionStorage` holds the selected event and ticket quantities during checkout.
- `eventful:orders` in `localStorage` holds placed orders. My tickets, the confirmation page and the header count all read from it.
- Clearing the browser's storage removes stored orders and any checkout draft.

## How the code is organised

```text
src/
  app/            App Router pages and the mock API (api/events, api/events/[id])
  components/     events, event-details, checkout, tickets, layout and ui components
  data/           events.ts, the static event catalogue
  hooks/          useEvents, useEvent, useOrders, useDebouncedValue
  lib/            helpers: format, pricing, phone, validation, availability,
                  filterEvents, order storage, checkout draft, api client, delay
  types/          shared TypeScript types
tests/            Vitest unit tests (format, pricing, phone)
public/images/    event images
```

Formatting and calculations (naira, dates, venue text, fees, totals, references, phone numbers, tickets left) live in `src/lib`, not in components.

Data flow for an event card: `src/data/events.ts` → `/api/events` route (filters with `filterEvents`) → `lib/api.ts` → `useEvents` (TanStack Query) → `app/page.tsx` → `EventCard`.

## Tests

```bash
npx vitest run
```

The tests in `tests/` cover the formatting, Nigerian phone normalisation and pricing helpers. <!-- Run this first and confirm every test passes before you submit. If it does not run, fix it or remove this section. -->

## Decisions and trade-offs

- **Filtering on the server.** The Events page sends its filters to `/api/events`, which applies them with one `filterEvents` helper, so the browser only receives the visible list. The search box is debounced by 300 ms so each keystroke does not trigger a request.
- **TanStack Query with `retry: false`.** Query retries failed requests by default, which would delay the error state by several seconds. With retries off, the error and "Try again" appear straight away.
- **Plain state and pure helpers for forms.** There are only three fields, so validation is written as small testable functions (`lib/validation.ts`, `lib/phone.ts`) instead of adding a form library.
- **Checkout draft in `sessionStorage`.** The chosen tickets are saved when the buyer clicks "Get tickets" and are rebuilt from the current event prices on the checkout page, so prices stored in the browser are never trusted.
- **Orders through `useSyncExternalStore`.** `useOrders` reads `localStorage` this way so the server and browser render the same first HTML (no hydration errors), and the header count, My tickets and the confirmation page always agree.
- **Tickets left are computed, not stored.** `lib/availability.ts` subtracts what this browser has bought from the event's remaining count whenever it is needed.
- **Double-press protection on payment.** A ref blocks a second press immediately, because state alone can lag behind two quick clicks.
- **Accessibility.** Semantic HTML, a label for every input, errors linked with `aria-describedby`, visible focus rings, keyboard use throughout, alt text on images, and each event card is one real link.

### Assumptions

- The 3% service fee is rounded to the nearest naira and is not charged on free tickets.
- Event times are shown in Lagos time (`Africa/Lagos`).
- The events list hides events that have started or passed, but a past event opened through a direct link still shows its details.
- The order reference is `EVT-` followed by six characters, without look-alike characters such as `0`, `O`, `1` and `I`.

### Known limitations

- **My tickets lists every order made in this browser,** as the brief describes. There are no accounts, so orders from different buyers on the same browser appear together. With a backend, orders would belong to a signed-in user.
- Refreshing during checkout keeps the chosen tickets, but the buyer's typed details are lost.
- Filters are not kept in the URL.
- The mock API delay and client-side data loading lower the Lighthouse performance score (see below).

## Lighthouse

Measured with Chrome DevTools Lighthouse on the live site: Performance 77, Accessibility 100, Best Practices 100, SEO 92. <!-- Confirm this run was on Mobile, then add the screenshot, e.g. docs/lighthouse-mobile.png -->

Performance is held down mainly by the required 500 to 1000 ms mock API delay, because the cards and their images cannot start loading until the API answers, and by loading events in the browser. Server-rendering the first page of events would improve it, but it would hide the loading state the brief asks to see. Images are about 800 px wide and between 48 and 146 KB.

## What I did not finish

Shareable filters in the URL, dark mode, saved events, add to calendar, QR code, pagination, a Playwright test.

## What I would improve with more time

- Keep search, filters and sort in the URL so links can be shared and the back button works.
- Add a component test and a Playwright test of the whole booking flow.
- Render the first page of events on the server to improve load time.
- Keep the buyer's typed details across a refresh during checkout.

## Known bug

Ticket orders are stored in the browser's local storage rather than being tied to accounts or users. Orders made in the same browser all appear together on My tickets, even if they were made by different buyers or in separate checkout sessions. This follows the brief ("every order placed in this browser"); with a backend, orders would belong to a signed-in user.

## How I fixed bug

I added a `userId` to each order and set it to the ID of the signed-in user when the order is created. The app still saves orders in the browser, but now it filters them by the current user before showing them on **My Tickets**, in the header’s ticket count, and on the order confirmation page. Ticket availability still considers all orders in the browser so that purchases by one account reduce the remaining stock for everyone using that browser.

This fixes orders from different signed-in accounts appearing together on **My Tickets**. Accounts and orders are still stored locally in the browser, though, so they do not sync across devices or browsers.

## Time and AI use

I spent about 20 hours with 5 days.

I used AI tools while building this: Claude (in chat) to plan the structure, draft and explain code, and help fix errors, and GitHub Copilot in VS Code for some edits. I reviewed, changed and tested the code, and I can explain how it works.

## Image credits

All images are in `public/images/`.

- `calabar-comedy-night.jpg`: <!-- source, author, link -->
- `abuja-founders-breakfast.jpg`: <!-- ... -->
- `lagos-startup-pitch-night.jpg`: <!-- ... -->
- `calabar-waterfront-concert.jpg`: <!-- ... -->
- `lagos-afrobeats-live.jpg`: <!-- ... -->
- `calabar-food-festival.jpg`: <!-- ... -->
- `abuja-tech-summit.jpg`: <!-- ... -->
- `abuja-stand-up-special.jpg`: <!-- ... -->
- `lagos-art-expo.jpg`: <!-- ... -->
- `lagos-devfest.jpg`: <!-- ... -->
- `calabar-gospel-night.jpg`: <!-- ... -->
- `lagos-comedy-clash.jpg`: <!-- ... -->

It was quite defficult to get the images to use as flyer, so i generted some of the with Gimini Ai.