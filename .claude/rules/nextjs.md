---
paths:
  - "src/**"
  - "next.config.ts"
---

# Next.js App Router

This project uses the App Router and runs as a Node server. The version is newer than what you may remember. Before you use a Next.js feature, read its page in `node_modules/next/dist/docs/app/`.

## Files in `src/app/`

| File                         | What it does                                                                        |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| `layout.tsx`                 | The frame around all pages. Keeps `await connection()`: the security nonce needs it |
| `<page>/page.tsx`            | One page at `/<page>`. Grid and `metadata` only                                     |
| `<page>/_sections/`          | Sections of that page. The `_` keeps them out of the address                        |
| `(name)/`                    | A group. Its name is not in the address                                             |
| `not-found.tsx`, `error.tsx` | Unknown address, broken page                                                        |
| `<path>/route.ts`            | An address that answers with data                                                   |

Next to `app/`: `src/proxy.ts` runs before every page and adds the security policy. `src/server/` holds code for the server only.

Never create `src/pages/`. Next.js would read it as the old Pages Router.

## Server and client components

- A component is a server component until its file starts with `"use client"`.
- Add `"use client"` only for state, effects, event handlers or browser features. Put it as low in the tree as you can.
- `page.tsx` and `layout.tsx` stay server components.
- A client component never imports from `src/server/`. Files there start with `import "server-only"`.
- Do not read the date, random values or `window` while rendering. The server and the browser would disagree.

## Moving between pages

- `Link` from `next/link` for links, `useRouter` and `usePathname` from `next/navigation` for the rest. Never `next/router`.

## Data

- The browser calls this app's own addresses. A route handler calls the real backend, so tokens and backend addresses stay on the server.
- Fake data for development sits behind the same addresses. It must be impossible to switch on by accident in production.
- Never cache personal data: `Cache-Control: no-store`.
