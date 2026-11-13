# Playwright BrowserContext Chat Lab

A tiny local chat application designed to practice Playwright BrowserContext isolation and multi-user testing.

## Requirements
- Node.js 18+

## Run
```bash
npm install
npm start
```
Open http://localhost:3000

## Run the Playwright test
In another terminal:
```bash
npx playwright install chromium
npx playwright test
```

## What to learn
- `browser.newContext()` creates an isolated browser session.
- Alice and Bob have different `localStorage` values.
- Cookies/cache/storage are isolated between contexts.
- Both users can interact with the same server-side chat data.
- This is useful for testing admin/user, buyer/seller, sender/receiver, or multi-user workflows.
