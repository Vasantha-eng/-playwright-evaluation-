# Restful-Booker API + Web Integration

Playwright TypeScript project combining API testing with browser automation against [restful-booker.herokuapp.com](https://restful-booker.herokuapp.com).

## Structure

- `tests/api-utils/ApiUtils.ts` — `getToken()` and `createBooking()`, with typed request/response interfaces
- `tests/booking.spec.ts` — creates a booking in `beforeAll`, then:
  - `@api` test: GETs `/booking/:id` and asserts firstname/lastname
  - `@web` test: injects the auth token into `localStorage` via `addInitScript()`, navigates to the booking URL, and asserts the page body contains the firstname

## Setup

```bash
npm install
npx playwright install
```

## Scripts

```bash
npm run regression   # run full test suite
npm run smoke        # run tests tagged @api
npm run report       # open the last HTML report
```

## Credentials

`admin` / `password123`

## CI

`.github/workflows/playwright.yml` (repo root) runs this project's regression suite on every push to `main` and uploads the HTML report as a build artifact.
