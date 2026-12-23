# CLAUDE.md

What the app does, for whom, and every behaviour: `REQUIREMENTS.md`. Read it before any change.

## Commands

- Install: `npm install`
- Dev server: `npm run dev` (http://localhost:5173)
- All fast checks: `npm run check` (lint, style, requirements, unit tests, types, build, secrets)
- Browser tests: `npm run test:e2e` (builds the app first; run `npx playwright install chromium` once)
- One browser test: `npx playwright test -g FR-10`
- One unit test: `npx vitest run src/path/file.test.tsx`
- Format: `npm run format`

## How work is done

- New project: `/start-project`. New or changed behaviour: `/add-feature`.
- A person approves three things: the plan, the merge and the release.
- Text, color or typo fix: no plan needed. Still run the checks.

## Where things go

- Behaviour: `REQUIREMENTS.md`. Colors and sizes: `src/index.css`. Routes: `src/App.tsx`.
- `src/components/ui/`: one control each. `src/components/shared/`: used by two or more pages. `src/components/layout/`: sidebar and header.
- `src/pages/<page>/index.tsx`: grid only. `src/pages/<page>/<section>/`: one card or block with its own data.
- `e2e/app.ts`: the only test file that knows how the app is reached and how server answers are faked.
- `page-sample/`: how pages must look. Read it, never import from it or edit it.
- Files use kebab-case, components PascalCase. Pages use default exports, everything else named exports.

## Hard rules

- Look for an existing component before you make a new one.
- Use only the project's tokens and spacing steps. An unknown class makes no CSS and no error. If something is missing, propose it.
- Tailwind v4: the theme is in `src/index.css`. Do not add `tailwind.config.js`.
- Do not write `dark:` for colors. The tokens change by themselves.
- Use `ms/me`, `ps/pe` and `start/end`, not left and right.
- Every section that loads data has loading, empty and error states.
- Show text from users or servers as text, never as HTML. Never put a secret in frontend code.
- Never weaken, skip or delete a test to make it pass. If the test is wrong, say so and wait.
- Ask before you add a package. Do not change code outside the task.

## Before you say it is done

1. `npm run check` and `npm run test:e2e` pass. Show the result.
2. Look at the changed page at 360px and 1280px, in light and dark.
3. Say what you did not check.

If the same mistake happens twice, propose a rule or a check for it.

## Rules by topic (`.claude/rules/`)

These load when you work on matching files. When you plan, open the ones you need: `ui-breakdown`, `page-sections`, `page-samples`, `color-tokens`, `typography`, `spacing`, `requirements`, `testing`, `security`, `data-and-errors`.
