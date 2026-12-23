# PROJECT NAME: requirements

Version 0.1 · DATE

This file fixes **what the app does**, not how it looks. Every behaviour has an ID, and a test with the same ID proves it. `npm run check:requirements` fails when an ID has no test.

## 1. Scope (a person fills this in)

- What it does, in one sentence:
- Who uses it, and on which devices:
- Pages, and the layout each one follows (list in `.claude/rules/page-layouts.md`):
- Main brand color (default `#465FFF`):
- Languages (default English only) and time zone:
- Data source (default mock data):
- Login, payments or personal data (yes / no):

| In scope now | Out of scope (later) |
| ------------ | -------------------- |
|              |                      |

## 2. Functional requirements

Number in groups of ten per area: FR-01 to FR-09 for the first area, FR-10 to FR-19 for the next. Never reuse an ID.

### Start

**FR-01 Pages open.** Every page opens with its title and without script errors.

- Given any page address, when it opens, then its title is shown.

<!-- Copy this block for each requirement:

**FR-10 Short name.** One sentence: what the user can do.
- Given ..., when ..., then ...
- Exact message: "..."
- Not allowed: ...

-->

### Server errors (all screens)

Decide these messages before building. Each one says what happened and what to do next.

| Server answer        | Message to the user                            |
| -------------------- | ---------------------------------------------- |
| 401                  | Your session ended. Sign in again.             |
| 403                  | You can't do this with your account.           |
| 404                  | We can't find this. It may have been removed.  |
| 409                  | This was changed by someone else. Reload it.   |
| 422                  | Per field: say what is wrong and how to fix it |
| 5xx or no connection | Something went wrong on our side. Try again.   |

## 3. Quality requirements

| ID                   | Requirement                                                               | How it is checked            |
| -------------------- | ------------------------------------------------------------------------- | ---------------------------- |
| NFR-01 Accessibility | WCAG 2.2 AA. Every control has a label, works by keyboard and shows focus | axe scan, plus a person      |
| NFR-02 Small screens | Works from 360 px wide, no sideways scrolling                             | Automatic test on every page |
| NFR-03 Speed         | Main content in under 2.5 s on a mid-range phone                          | Lighthouse before release    |
| NFR-04 Browsers      | Last 2 versions of Chrome, Edge, Safari and Firefox                       | By hand before release       |

## 4. Words we use

Use the same words in the app, the tests and this file.

| Word | Meaning | Do not say |
| ---- | ------- | ---------- |
|      |         |            |

## 5. Not automated yet

Every ID here needs a reason and is checked by hand before each release.

| ID     | Reason                          |
| ------ | ------------------------------- |
| NFR-03 | Needs a deployed version        |
| NFR-04 | Automatic tests use Chrome only |

## 6. Open questions

A feature is not built while its question is open.

-
