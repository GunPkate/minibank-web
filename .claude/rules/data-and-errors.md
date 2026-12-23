---
paths:
  - "src/app/**"
  - "src/hooks/**"
  - "src/api/**"
  - "src/server/**"
  - "src/utils/**"
---

# Data, sending and errors

## Every section that loads data

| State                     | Show                                                      |
| ------------------------- | --------------------------------------------------------- |
| Loading                   | Placeholder with the same size as the content             |
| Empty                     | What would be here, and the next action                   |
| No result after filtering | "No ... match these filters" and a "Clear filters" button |
| Error                     | What happened, what to do, and a "Try again" button       |

- Use the messages in `REQUIREMENTS.md`. Never show a stack trace, an internal code or raw server text.
- If the server sends a request ID, show it as "Reference for support".
- Never hide an error behind an endless spinner.
- Announce changes: `role="status"` for progress and success, `role="alert"` for errors.

## Every form or action that sends data

- Validate first. One message per problem, next to the field.
- While sending, the button is disabled and says so ("Saving…"). A double click sends once.
- After an error, keep everything the user typed.
- Ask before anything that cannot be undone. Name the item in the question.
- Escape and Cancel close without sending.

## When sending twice would be harmful (payment, order, booking)

- Create one key when the form opens and send it as `Idempotency-Key`. A retry uses the same key, a new form gets a new one.
- A timeout is **not** a failure. Say "We are confirming ...", tell the user not to send again, and check the status until it is known. Then stop checking.
- Never retry automatically after a timeout.

## Money, dates and numbers

- Keep money as text from the server to the screen. Add and compare it in the smallest unit (cents, satang) as whole numbers. Never use decimals of type `number`.
- Format with `Intl` in one shared function, not in each component.
- Show times in the time zone from `REQUIREMENTS.md`, not the time zone of the server.
