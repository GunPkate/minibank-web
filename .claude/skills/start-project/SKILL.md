---
name: start-project
description: Plan and build a new Next.js (App Router) project with these rules. Use once, in a repo that has no package.json yet.
---

# Start the project

Templates are in `.claude/skills/start-project/templates/`. Their folders match the project's folders.

## 1. Agree on what to build

1. **Ask** what the app does, who uses it, which pages it needs, the brand color, languages, data source, and if it has login, payments or personal data. Ask only what the person has not said.
2. **Copy** `templates/REQUIREMENTS.md` to the top folder and fill in section 1.
3. **Write the requirements** in section 2, following `.claude/rules/requirements.md`. Unclear points go in "Open questions".
4. **Plan the pages.** Read `ui-breakdown.md`, `page-sections.md` and `page-layouts.md` in `.claude/rules/`. Write the page and section tree.
5. **STOP.** Show the requirements, the tree and the stack: Next.js App Router, TypeScript, Tailwind CSS v4, Base UI, run as a Node server. Wait for a person to approve all three.

## 2. Set up

1. Copy everything from `templates/`, dot files too. Do not overwrite the filled-in `REQUIREMENTS.md`.
2. Create `package.json` with the project's name:

   ```json
   {
     "name": "my-app",
     "private": true,
     "version": "0.1.0",
     "type": "module",
     "scripts": {
       "dev": "next dev",
       "build": "next build && npm run check:secrets",
       "start": "next start",
       "typecheck": "next typegen && tsc --noEmit",
       "lint": "eslint .",
       "format": "prettier --write .",
       "test": "vitest run",
       "check:style": "node scripts/check-style.mjs",
       "check:requirements": "node scripts/check-requirements.mjs",
       "check:secrets": "node scripts/check-secrets.mjs",
       "check": "npm run lint && npm run check:style && npm run check:requirements && npm run test && npm run typecheck && npm run build",
       "test:e2e": "playwright test"
     }
   }
   ```

3. Install:

   ```bash
   npm install next react react-dom server-only @base-ui/react class-variance-authority clsx tailwind-merge @fontsource-variable/outfit
   npm install -D typescript@~6.0 @types/node @types/react @types/react-dom tailwindcss @tailwindcss/turbopack eslint @eslint/js typescript-eslint eslint-plugin-react-hooks @next/eslint-plugin-next globals prettier prettier-plugin-tailwindcss vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom @playwright/test @axe-core/playwright
   npx playwright install chromium
   ```

4. Set the app's name in `src/app/layout.tsx`. Replace `src/app/icon.svg` with a simple icon.
5. `npm run check` and `npm run test:e2e` must pass before you go on.

## 3. Build

1. **Brand.** If the color is not the default, change the brand values in `src/app/globals.css`, then run the accessibility test.
2. **Primitives** the plan needs, in `src/components/ui/`.
3. **Layout:** sidebar, header, theme switch.
4. **Pages**, one at a time: create `src/app/<page>/page.tsx`, add it to `pages` in `e2e/app.ts`, write one test per requirement, build it section by section, run both checks.
5. **Report** what is done, what is in "Not automated yet", and what a person should look at.
