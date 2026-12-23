---
paths:
  - "e2e/**"
  - "src/**/*.test.{ts,tsx}"
---

# Testing

| Level         | Tool              | Tests                                          | Where                             |
| ------------- | ----------------- | ---------------------------------------------- | --------------------------------- |
| Behaviour     | Playwright        | Every FR, in a real browser at 1280 and 360 px | `e2e/<area>.spec.ts`              |
| Accessibility | axe in Playwright | NFR-01 on every page, light and dark           | `e2e/a11y.spec.ts`                |
| Logic         | Vitest            | Calculations, formatting, validation           | Next to the file: `money.test.ts` |
| Component     | Testing Library   | States that are hard to reach in a browser     | Next to the component             |

## Rules

- The name starts with the ID: `test("FR-10 an empty name is explained", ...)`.
- Find elements by role, label or visible text. Never by class, position or test ID. Then a redesign keeps the tests green.
- Specs say **what** the user does. `e2e/app.ts` knows **how**: addresses, navigation, fake server answers. Add a method there when two tests repeat the same steps.
- Test the exact message and what must not happen, not only the good path.
- Wait for something visible. No fixed waiting times.
- Each test works alone and in any order.
- axe sees only what is open. Open each dialog, menu and error message in a test, then scan again.
- axe cannot find everything. A person still tests with the keyboard.
- `test.skip` does not count as a test for the requirements check.
- For a bug: first write a test that fails because of it, then fix it.
