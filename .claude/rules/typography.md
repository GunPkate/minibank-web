---
paths:
  - "src/**/*.{tsx,css}"
---

# Typography

One font: Outfit (`font-sans`). Eight sizes, no others.

| Class             | Size / line height | Weight                         | Use for                              |
| ----------------- | ------------------ | ------------------------------ | ------------------------------------ |
| `text-caption`    | 12 / 16            | `font-normal` or `font-medium` | Table header, badge, helper text     |
| `text-body`       | 14 / 20            | `font-normal`                  | **Default.** Body, input, table cell |
| `text-subtitle`   | 16 / 24            | `font-medium`                  | Heading inside a card                |
| `text-title`      | 18 / 28            | `font-semibold`                | Card title                           |
| `text-page`       | 20 / 30            | `font-semibold`                | Page title                           |
| `text-display-sm` | 24 / 32            | `font-semibold`                | Metric value, sign-in title          |
| `text-display-md` | 32 / 40            | `font-semibold`                | Status page title                    |
| `text-display-lg` | 48 / 60            | `font-bold`                    | 404 number, landing title            |

Buttons, labels and menu items use `text-body font-medium`.

## Ready-made combinations

| Role          | Classes                                         |
| ------------- | ----------------------------------------------- |
| Page title    | `text-page font-semibold text-ink-strong`       |
| Card title    | `text-title font-semibold text-ink-strong`      |
| Body          | `text-body text-ink`                            |
| Description   | `text-body text-ink-muted`                      |
| Metric value  | `text-display-sm font-semibold text-ink-strong` |
| Error message | `text-caption text-danger-ink`                  |

## Rules

- Do not use Tailwind's `text-xs` to `text-9xl`. Do not add `leading-*`; each size has its own.
- One card uses at most three sizes.
- Choose `h1`–`h6` by document order and the size by this table.

## Adding a size

Change three places: `src/app/globals.css`, the list in `src/utils/cn.ts` and the table above. If you forget the list, `cn()` reads the size as a color and drops it.

## Other alphabets

Outfit has Latin letters only. For Thai, Arabic, Chinese and others, propose a second font package and add it after Outfit in `--font-sans`.
