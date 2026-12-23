# mini-bank web

Customer web app for mini-bank: accounts, transfers and notifications. What it does is written in `REQUIREMENTS.md`.

There is no real bank behind it yet. A fake bank (`src/server/`) answers `/v1/...`. It is on during `npm run dev` and in the tests. In production it stays off unless you set `FAKE_BANK=on`.

Built with Next.js (App Router), TypeScript and Tailwind CSS v4. It runs as a Node server.

## Start

```bash
npm install
npm run dev
```

Open http://localhost:3000. Each browser gets its own data. Restart the server to reset it.

## Try each answer

The last two digits of the amount choose what the fake bank answers:

| Amount ends in | Answer                                      |
| -------------- | ------------------------------------------- |
| `.13`          | Failed                                      |
| `.14`          | Being confirmed, completes after 20 seconds |
| anything else  | Completed                                   |

## Run the built app

```powershell
npm run build
$env:FAKE_BANK="on"; npm run start
```

How to release it: `docs/release.md`.

## Checks

```bash
npm run check                      # lint, style, requirements, unit tests, types, build
npx playwright install chromium    # once
npm run test:e2e                   # browser tests
```

`page-sample/` is a design reference only. The app does not use it.
