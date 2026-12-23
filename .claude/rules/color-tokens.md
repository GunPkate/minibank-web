---
paths:
  - "src/**/*.{tsx,css}"
---

# Color tokens

Values are in `src/app/globals.css`. Each token has a light and a dark value, so one class covers both.

## Surfaces and lines

| Job                             | Class                 | Light     | Dark      |
| ------------------------------- | --------------------- | --------- | --------- |
| Page background                 | `bg-surface-page`     | `#F9FAFB` | `#101828` |
| Card                            | `bg-surface-card`     | `#FFFFFF` | white 3%  |
| Input                           | `bg-surface-field`    | `#FFFFFF` | `#101828` |
| Menu, popover, dialog           | `bg-surface-overlay`  | `#FFFFFF` | `#1E2635` |
| Hover, neutral fill             | `bg-surface-hover`    | `#F3F4F6` | white 5%  |
| Card border                     | `border-line`         | `#E5E7EB` | `#1E2939` |
| Divider inside a card           | `border-line-soft`    | `#F3F4F6` | `#1E2939` |
| Input and outline button border | `border-line-control` | `#D1D5DC` | `#364153` |

## Text

| Job                   | Class             | Light     | Dark      |
| --------------------- | ----------------- | --------- | --------- |
| Title, main value     | `text-ink-strong` | `#1E2939` | white 90% |
| Body, label           | `text-ink`        | `#364153` | `#D1D5DC` |
| Secondary             | `text-ink-muted`  | `#5F6777` | `#99A1AF` |
| Placeholder, disabled | `text-ink-faint`  | `#5F6777` | `#99A1AF` |
| Link, active item     | `text-brand-ink`  | `#3641F5` | `#7592FF` |

## Brand

| Job                       | Class                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------- |
| Main action               | `bg-brand-500 text-white hover:bg-brand-600`                                                  |
| Active item, selected row | `bg-brand-soft text-brand-ink`                                                                |
| Focus                     | Nothing to add: `src/app/globals.css` draws a solid outline on every control. Never remove it |

One main action per section. To change the brand, replace the whole `brand-50`–`brand-950` scale and the two dark `brand` values in `globals.css`; do not edit components.

## Status

| Meaning       | Soft background   | Text and icon      | Solid        |
| ------------- | ----------------- | ------------------ | ------------ |
| Success       | `bg-success-soft` | `text-success-ink` | `bg-success` |
| Error, delete | `bg-danger-soft`  | `text-danger-ink`  | `bg-danger`  |
| Warning       | `bg-warning-soft` | `text-warning-ink` | `bg-warning` |
| Info          | `bg-info-soft`    | `text-info-ink`    | `bg-info`    |

Status is never color alone: add text or an icon. Put text on `bg-danger` only (white, for delete buttons). The other solid colors are for dots and bars.

Input borders are pale, so every input needs a visible label.

## Charts

Read colors from the CSS variables so charts follow the theme. Series order: `--color-brand-500`, `--color-brand-300`, then status colors only when they mean a status. Grid: `--color-line`. Axis text: `--color-ink-muted`.
