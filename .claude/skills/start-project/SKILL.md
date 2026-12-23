---
name: start-project
description: Plan and build a new React project with these rules. Use once, in a repo that has no package.json yet.
---

# Start the project

Templates are in `.claude/skills/start-project/templates/`. Their folders match the project's folders.

## 1. Agree on what to build

1. **Ask** what the app does, who uses it, which pages it needs, the brand color, languages, data source, and if it has login, payments or personal data. Ask only what the person has not said.
2. **Copy** `templates/REQUIREMENTS.md` to the top folder and fill in section 1.
3. **Write the requirements** in section 2, following `.claude/rules/requirements.md`. Unclear points go in "Open questions".
4. **Plan the pages.** Read `ui-breakdown.md`, `page-sections.md` and `page-layouts.md` in `.claude/rules/`. Write the page and section tree.
5. **STOP.** Show the requirements and the tree. Wait for a person to approve both.

## 2. Set up

1. Create a React and TypeScript app with Vite in a temporary folder: `npm create vite@latest <temp> -- --template react-ts`. Move `index.html`, `package.json`, `src/main.tsx` and `src/App.tsx` to the top folder. Leave the rest behind.
2. Copy everything from `templates/`, dot files too. Do not overwrite the filled-in `REQUIREMENTS.md`.
3. In `package.json`, set the name and replace `scripts` with:

   ```json
   {
     "dev": "vite",
     "typecheck": "tsc -b",
     "lint": "eslint .",
     "format": "prettier --write .",
     "test": "vitest run",
     "check:style": "node scripts/check-style.mjs",
     "check:requirements": "node scripts/check-requirements.mjs",
     "check:secrets": "node scripts/check-secrets.mjs",
     "build": "tsc -b && vite build && npm run check:secrets",
     "preview": "vite preview --port 4173 --strictPort",
     "check": "npm run lint && npm run check:style && npm run check:requirements && npm run test && npm run build",
     "test:e2e": "playwright test"
   }
   ```

4. Install:

   ```bash
   npm install react-router @base-ui/react class-variance-authority clsx tailwind-merge @fontsource-variable/outfit
   npm install -D tailwindcss @tailwindcss/vite @vitejs/plugin-react typescript@~6.0 @types/node eslint @eslint/js typescript-eslint eslint-plugin-react-hooks globals prettier prettier-plugin-tailwindcss vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom @playwright/test @axe-core/playwright
   npm uninstall oxlint
   npx playwright install chromium
   ```

5. Set the page title in `index.html` and remove the Vite icon. In `src/main.tsx`, put `BrowserRouter` around `App`. Replace `src/App.tsx` with the routes and one simple page whose title is in `pages` in `e2e/app.ts`.
6. `npm run check` and `npm run test:e2e` must pass before you go on.

## 3. Build

1. **Brand.** If the color is not the default, change the brand values in `src/index.css`, then run the accessibility test.
2. **Primitives** the plan needs, in `src/components/ui/`.
3. **Layout:** sidebar, header, theme switch.
4. **Pages**, one at a time: add it to `src/App.tsx` and to `pages` in `e2e/app.ts`, write one test per requirement, build it section by section, run both checks.
5. **Report** what is done, what is in "Not automated yet", and what a person should look at.
