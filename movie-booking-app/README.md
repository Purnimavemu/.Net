# Movie Ticket Booking Application (Angular)

An Angular + Bootstrap application demonstrating **structural directives**, **attribute directives**, **custom directives**, **built-in pipes**, **custom pipes**, filtering, and ticket booking with static movie data.

## Features Implemented

- **4 Components:** `Header`, `Movies`, `MovieCard`, and `Footer`.
- **9 Movies** across English, Hindi, Telugu, Tamil, and Malayalam with local SVG posters and realistic show timings, pricing, discounts, and seat counts.
- **Structural Directives (`CommonModule`):**
  - `*ngFor` — movie cards, language dropdown options, and show timings
  - `*ngIf` — `Book Now`, `Sold Out`, `Advance Booking Not Started`, and `No Movies Found`
  - `ngSwitch` — status messages (`Book Your Tickets`, `Releasing Soon`, `Tickets Unavailable`)
- **Attribute Directives:**
  - `ngClass` — Bootstrap status badge classes (`bg-success`, `bg-warning`, `bg-danger`)
  - `ngStyle` — dynamic rating colors (`green` ≥8, `orange` 5–7.9, `red` <5) and discount-based ticket price colors
- **Custom Directives:**
  - `appMovieHighlight` — changes card background color on hover and restores it on mouse leave
  - `appTrendingMovie` — highlights cards with a border when rating is `8.5` or above
- **Built-in Pipes:** `uppercase`, `lowercase`, `titlecase`, `currency`, `date` (`dd-MM-yyyy`), `number` (`1.1-1`), `percent`, `slice` (`0:100`), and `json` (selected movie debug panel)
- **Custom Pipes:**
  - `discount` — computes final ticket price after discount (e.g., `300 | discount:20` → `240`)
  - `movieDuration` — converts minutes to hours/minutes (e.g., `165 | movieDuration` → `2 hrs 45 mins`)
- **Filtering & Booking:** Language and status dropdowns, live seat decrement on **Book Now**, automatic transition to `Housefull` when seats hit `0`, and Bootstrap progress bar for seat availability.

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Build & Test

```bash
npm run build
npm test -- --watch=false
```
