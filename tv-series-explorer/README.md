# TV Series Explorer (Angular)

An Angular + Bootstrap application demonstrating **HTTP Client (`provideHttpClient()`)**, **Services & Dependency Injection**, **Custom Pipes**, **Static & Dynamic Routing**, search, and filtering using the live **TVmaze REST API**.

## API Endpoints Used

- All Shows: `https://api.tvmaze.com/shows?page=0`
- Show Details: `https://api.tvmaze.com/shows/:id`
- Search Shows: `https://api.tvmaze.com/search/shows?q=:query`
- Show Episodes: `https://api.tvmaze.com/shows/:id/episodes`

## Routes

| Route | Component |
|-------|-----------|
| `/home` | Home |
| `/shows` | Shows (search + language, genre, rating, status filters) |
| `/shows/:id` | Show Details |
| `/shows/:id/episodes` | Episodes (filtered by season number) |

## Custom Pipes

- `ratingStatus` — `Outstanding` (≥9), `Excellent` (8–<9), `Good` (6–<8), `Average` (<6), `Not Rated` (`null`)
- `runtimeFormat` — converts minutes (e.g. `90` → `1 hr 30 mins`, `120` → `2 hrs`)
- `genreFormat` — joins genres with ` | `
- `shortDescription` — strips HTML tags and truncates to `maxLength` with `...`
- `showStatus` — maps TVmaze statuses to readable labels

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
