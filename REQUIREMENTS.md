# mini-bank customer web app: requirements

Version 1.0 · 2026-12-23 · Source of behaviour: `e2e/mockup.html` (the single-file mockup)

This document fixes **what the app does**, not how it looks. The visual design is free: any layout,
colours or components are acceptable as long as every acceptance criterion below still holds and the
automated tests in `e2e/` pass unchanged. The tests find elements only by role, label and visible
text, never by CSS class or position.

## 1. Scope

| In scope (v1) | Out of scope (later) |
| --- | --- |
| Overview: total balance, account cards, recent transfers, latest notifications | Login screen (Keycloak) and roles: see section 4 |
| Accounts list, open a new account | Card management, statements, PDF download |
| New transfer: details, review, send, result | Scheduled or recurring transfers |
| Transfer history: filter, search, details, retry | Exporting history |
| Notifications: list, unread count, mark all as read | Push notifications |

Users: retail customers (role `CUSTOMER`) on desktop and mobile browsers.

## 2. Functional requirements and acceptance criteria

Each requirement has an ID. The automated test with the same ID proves it (`npx playwright test -g FR-12`).

### Overview and accounts

**FR-01 Total balance.** The overview shows the sum of all the customer's account balances.
- Given accounts of ฿84,250.00, ฿12,480.50 and ฿4,200.00, the total shows ฿100,930.50.
- The sum is exact: amounts are added in satang (integer), never as floating point.
- Pending (UNKNOWN) transfers are not deducted; a note says so.

**FR-02 Account list.** Every account shows its name, type, 10-digit number, status and balance.
- A frozen account shows the status "Frozen".

**FR-03 Frozen accounts cannot send.** A frozen account's Transfer button is disabled, and it is not
offered in the transfer form's "From" list.

**FR-04 Open an account.** The customer chooses Savings or Current and a first deposit.
- A deposit below ฿500.00 shows "The first deposit must be at least ฿500.00." and nothing is created.
- A valid deposit closes the dialog and the new account appears in the list with that balance.

### New transfer

**FR-10 Validation before review.** The form refuses to continue, with one clear message per problem:

| Input | Message |
| --- | --- |
| Destination not exactly 10 digits | Enter the full 10-digit account number. |
| Destination equals the From account | Choose a different account to send to. |
| Amount not a positive number with at most 2 decimals | Enter an amount like 1500 or 1500.50. |
| Amount above the available balance | That's more than the ฿{balance} available. |

The destination field accepts digits only. Saved payees fill the destination in one click.

**FR-11 Review step.** Before sending, the customer sees the amount, the From account, the destination
(payee name when known, otherwise the masked number), the note and the fee, plus the sentence
"If the connection drops, pressing Send again is safe." The Edit button returns to the form with all
values kept. The Send button shows the amount ("Send ฿1,500.00").

**FR-12 Completed.** When the server answers COMPLETED:
- the result says "Money sent" and names the masked destination;
- the From balance and the total drop by exactly the amount, once;
- the transfer is first in the history with status Completed.

**FR-13 Failed.** When the server answers FAILED, the result says "Transfer not sent", gives the reason
in plain words (from the failure code) and states "No money was moved". Balances do not change.

**FR-14 Unknown (timeout).** When the server answers UNKNOWN (HTTP 202), the result says
"We are confirming your transfer", explains that the money moved once or not at all, and asks the
customer not to send it again. It is never shown as failed.

**FR-15 Unknown resolves by itself.** A transfer being confirmed is labelled "Being confirmed" in the
history and on the overview. When the backend settles it, the label changes without a page reload
(the app polls `GET /v1/transfers/{id}` every 5 seconds while it is UNKNOWN, and stops polling after that).

**FR-16 Idempotency key.** A new `Idempotency-Key` (UUID) is created when the transfer form opens and
sent with `POST /v1/transfers`. Retrying the same transfer (double click, network retry) reuses it;
a new transfer gets a new one. The result screen shows a "Request key" and a "Reference for support"
(the correlation id).

**FR-17 No double submit.** From pressing Send until the answer arrives, no primary action (Send,
Done) can be pressed; a "Sending…" state is shown.

**FR-18 Cancel.** Cancel, the close button and the Escape key close the transfer without sending anything.

### History

**FR-20 Status filter.** Tabs All / Completed / Being confirmed / Failed filter the list, and a count
shows "{shown} of {total} transfers".

**FR-21 Search.** Search matches the account numbers, the amount (commas ignored: "2,850" finds 2850.00)
and the note. An account filter narrows to one account. When nothing matches, the screen says
"No transfers match these filters" with a "Clear filters" button that resets status, search and account.

**FR-22 Failed transfer details.** A failed row shows its reason. Its details offer "Try this transfer
again", which opens the form prefilled with the same accounts and amount (and a new Idempotency-Key).
Frozen-account failures do not offer a retry.

### Notifications

**FR-30 Notification list.** Shows money in, money out, failed and pending notifications, newest first,
with a time. Account numbers are always masked to the last 4 digits (xxxxxx0040).

**FR-31 Unread count.** The navigation shows the number of unread notifications; "Mark all as read"
sets it to zero and hides the badge.

### Error states (all screens)

**FR-40** Every server error shows what happened and what to do next, plus the correlation id as a
reference for support. No stack traces, SQL or internal codes are shown.

| Server answer | Message to the customer |
| --- | --- |
| 401 | Session expired: sign in again (return to the same screen afterwards) |
| 403 | You can't do this with this account |
| 409 `REQUEST_IN_PROGRESS` | This transfer is already being processed |
| 422 `IDEMPOTENCY_KEY_REUSED` | Start a new transfer |
| 5xx / network | Something went wrong on our side. Your money is safe. Try again in a minute |

## 3. Non-functional requirements

| ID | Requirement | How it is checked |
| --- | --- | --- |
| NFR-01 Accessibility | WCAG 2.2 AA: every control has a label, full keyboard use, visible focus, dialogs trap focus and close with Escape, status changes announced (`role="status"`/`alert`) | `@axe-core/playwright` scan with zero serious violations + manual keyboard pass |
| NFR-02 Responsive | Works from 360 px wide; navigation collapses into a menu on small screens | Manual review at 360, 768, 1280 px |
| NFR-03 Money format | Thai Baht with 2 decimals (฿1,500.00); amounts kept as strings end to end; no `number` arithmetic on money | Code review + FR-01, FR-12 |
| NFR-04 Time | Shown in Asia/Bangkok time | Tests run with `timezoneId: Asia/Bangkok` |
| NFR-05 Performance | First load under 2.5 s (LCP) on a mid-range phone over 4G; interactions under 200 ms (INP) | Lighthouse in CI, budget fails the build |
| NFR-06 Browsers | Last 2 versions of Chrome, Edge, Safari, Firefox; Safari iOS 17+ | Playwright projects per browser before release |

## 4. Security rules

These are release blockers. A pull request that breaks one is not merged.

1. **Authentication:** login through Keycloak with Authorization Code + PKCE. The password grant is never used by the app.
2. **Tokens:** never in `localStorage`, `sessionStorage` or cookies readable by JavaScript. Keep them in memory (SPA) or, preferred, server-side behind an HttpOnly, Secure, SameSite=Lax session cookie (backend-for-frontend).
3. **Authorization is the server's job:** the UI hides what the user can't do, but every API call is checked by the backend (role and account ownership). The UI never decides access on its own.
4. **No secrets in the bundle:** only public config (`VITE_*` / `NEXT_PUBLIC_*`) reaches the browser; a build check fails if a key or secret pattern appears in `dist/`.
5. **Output encoding:** render user and server text as text. No `innerHTML` / `dangerouslySetInnerHTML` with data. (The mockup uses `innerHTML` with fixed mock data only; the real app must not.)
6. **Content Security Policy:** `default-src 'self'`; `script-src 'self'` (no inline scripts, no `unsafe-eval`); `connect-src` only the API and Keycloak origins; `frame-ancestors 'none'`. Plus `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
7. **Input:** validate on the client for usability and again on the server for safety; account numbers match `^\d{10}$`, amounts `^\d+(\.\d{1,2})?$`.
8. **Privacy:** account numbers masked to the last 4 digits everywhere except the customer's own account details; no personal data in URLs, logs or analytics events.
9. **Session:** sign out after 10 minutes of inactivity with a warning at 9 minutes; sign out clears the session server-side.
10. **Dependencies:** `npm audit --audit-level=high` and a lockfile in CI; no package added without review; Renovate or Dependabot weekly.
11. **Transfers:** every `POST /v1/transfers` carries an `Idempotency-Key` and an `X-Correlation-Id`; the UI never retries a transfer automatically after a timeout (FR-14).

## 5. Automated tests

| Level | Tool | What | Where |
| --- | --- | --- | --- |
| End-to-end (behaviour) | Playwright | FR-01 to FR-31, 18 tests, by role/label/text | `e2e/*.spec.ts` |
| Component | Vitest + Testing Library | Form validation, money formatting, result screens per outcome | `src/**/*.test.tsx` (React app) |
| API contract | MSW handlers from the backend's OpenAPI | Payload shapes, status codes | `src/mocks/` |
| Accessibility | `@axe-core/playwright` | NFR-01 on every page | `e2e/a11y.spec.ts` (to add) |

Run:

```bash
npm ci
npx playwright install chromium        # once
npm run test:e2e                       # against the mockup
npm run test:e2e:app                   # same tests against the React app on :5173
```

`e2e/app.ts` is the only file that knows how the app is reached and how the server answer is chosen
(the mockup's "Preview server response" switch, or a mocked `POST /v1/transfers` in the real app).
When the React app replaces the mockup, only that file may change, never the specs.

### Manual checks before release (not automated)

- [ ] Mobile layout at 360 px: menu opens and closes, drawer fills the screen, nothing overflows
- [ ] Keyboard only: complete a transfer from overview to result; focus is always visible and returns to the opener when a dialog closes
- [ ] Screen reader (NVDA or VoiceOver): result of a transfer is announced
- [ ] Thai characters and the ฿ sign render in every font weight

## 6. Review step (every pull request)

A pull request is merged only when all of these hold:

- [ ] CI is green: lint, type check, unit tests, Playwright suite, axe scan, `npm audit`
- [ ] Every changed behaviour has an FR ID; new behaviour adds a requirement here and a test with that ID
- [ ] No spec in `e2e/*.spec.ts` was weakened to make it pass (reviewer compares the diff)
- [ ] Security rules in section 4 checked; any `innerHTML`, storage access or new dependency explained in the PR
- [ ] Screens for changed UI attached (desktop and 360 px)
- [ ] Copy follows the terms used here ("Being confirmed", "Money sent", "Transfer not sent")
- [ ] One approving review from a second developer; security-sensitive changes (auth, tokens, CSP) need two

**Definition of done for a feature:** requirement written, acceptance criteria met, tests green in CI,
reviewed, deployed to staging, checked by the product owner on staging.

## 7. Release and rollback

### Release

1. **Freeze:** merge to `main` only through reviewed pull requests; tag the release `web-vX.Y.Z`.
2. **Build once:** CI builds the static bundle and the nginx image `minibank/web:<git-sha>`; the same image goes to every environment.
3. **Staging:** deploy, run the full Playwright suite against staging (`MINIBANK_URL=https://staging…`), Lighthouse budget, manual checks in section 5.
4. **Approval:** product owner signs off on staging; the release note lists FR IDs added or changed.
5. **Production, gradual:** roll out with `maxUnavailable: 0`; if a canary is available, send 10 % of traffic for 30 minutes, then 100 %.
6. **Verify (first 30 minutes):** smoke test (log in, view accounts, open the transfer form; no real transfer); watch JavaScript error rate, 4xx/5xx from the API, transfer outcome mix (COMPLETED / FAILED / UNKNOWN), LCP.

Static assets use content-hashed file names and are cached for a year; `index.html` is never cached,
so a release (or rollback) takes effect on the next page load.

### Rollback

Roll back when, in the first 24 hours, any of these is seen: JavaScript error rate doubles; a
security rule is broken; transfers show a new error pattern; FR-12 to FR-17 behave differently in production.

1. **Decide fast:** the on-call developer may roll back without waiting for a meeting; tell the team in the release channel.
2. **Roll back the frontend:** `kubectl -n minibank rollout undo deployment/minibank-web` (or redeploy the previous image tag). Takes effect as soon as browsers load the previous `index.html`.
3. **Confirm:** smoke test again; error rate back to normal.
4. **Backend compatibility:** the web app must work with the current and the previous API version, so a frontend rollback never needs a backend rollback (and the reverse). API changes are additive only.
5. **Feature flags:** risky features ship behind a flag (for example `transfers.newResultScreen`) so they can be switched off without a deploy.
6. **Follow-up:** write a short incident note (what, impact, why, fix), add a test that would have caught it, then release the fix through the normal steps.

## 8. Traceability

| ID | Test |
| --- | --- |
| FR-01 – FR-04 | `e2e/overview-accounts.spec.ts` |
| FR-10 – FR-18 | `e2e/transfer.spec.ts` |
| FR-20 – FR-22, FR-30 – FR-31 | `e2e/history-notifications.spec.ts` |
| FR-40 (and more for FR-16, FR-17, FR-22) | `e2e/errors.spec.ts` |
| NFR-01 | `e2e/a11y.spec.ts` |
| NFR-02 | `e2e/smoke.spec.ts` |
| NFR-03, NFR-04 | `src/utils/money.test.ts`, `src/utils/format.test.ts` |

## 9. Not automated yet

Checked by hand before each release. `npm run check:requirements` reads this table.

| ID | Reason |
| --- | --- |
| NFR-05 | Speed needs a deployed version |
| NFR-06 | The automated tests use Chrome only |
