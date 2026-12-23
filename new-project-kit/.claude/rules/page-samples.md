---
paths:
  - "page-sample/**"
  - "src/pages/**"
---

# Page samples

`page-sample/` holds the pages the new project must look like. `page-sample/README.md` lists each page and its file.

## When a page has a sample

1. Open the sample page and every section file it imports before writing.
2. Keep the same sections, order, grid columns, card layout, control types and states. Change only the content `REQUIREMENTS.md` asks for.
3. The sample decides sections, order, grid and card layout. For padding, gap and font size, take the nearest step in `spacing.md` and `typography.md`. The difference is at most a few pixels.
4. Rebuild with this project's color tokens, using the table below. Never copy palette classes, `dark:` colors or hex.
5. Compare the result with the running sample at 360px and 1280px, in light and dark.

If a page has no sample, start from the nearest one and say which.

## Do not

- Import from `page-sample/`, edit it, or delete it.
- Copy a whole file and leave unused parts. Bring over only what the page uses.
- Reuse TailAdmin's logo, name, demo people or page titles in the finished project.
- Bring in i18n unless `REQUIREMENTS.md` lists more than one language.

## Sample color to token

| In the sample                                     | Write                                  |
| ------------------------------------------------- | -------------------------------------- |
| `bg-gray-50` page, `dark:bg-gray-900`             | `bg-surface-page`                      |
| `bg-white dark:bg-white/3`                        | `bg-surface-card`                      |
| `bg-white dark:bg-gray-900` input                 | `bg-surface-field`                     |
| `bg-white dark:bg-surface-overlay`                | `bg-surface-overlay`                   |
| `bg-gray-100 dark:bg-white/5`, `dark:bg-gray-800` | `bg-surface-hover`                     |
| `border-gray-200 dark:border-gray-800`            | `border-line`                          |
| `border-gray-100 dark:border-gray-800`            | `border-line-soft`                     |
| `border-gray-300 dark:border-gray-700`            | `border-line-control`                  |
| `text-gray-800 dark:text-white/90`                | `text-ink-strong`                      |
| `text-gray-700 dark:text-gray-300`                | `text-ink`                             |
| `text-gray-500 dark:text-gray-400`                | `text-ink-muted`                       |
| `text-gray-400 dark:text-gray-500`                | `text-ink-faint`                       |
| `text-brand-500 dark:text-brand-400`              | `text-brand-ink`                       |
| `bg-brand-50 dark:bg-brand-500/12` or `/15`       | `bg-brand-soft`                        |
| `green`, `red`, `amber`, `sky`                    | `success`, `danger`, `warning`, `info` |

## Sample size to token

| In the sample                         | Write                               |
| ------------------------------------- | ----------------------------------- |
| `text-xs`                             | `text-caption`                      |
| `text-sm`                             | `text-body`                         |
| `text-base`                           | `text-subtitle`                     |
| `text-lg`, `text-title-sm`            | `text-title`                        |
| `text-title-lg`                       | `text-page`                         |
| `text-2xl`, `text-heading-six`        | `text-display-sm`                   |
| `shadow-theme-xs` / `shadow-theme-lg` | `shadow-control` / `shadow-overlay` |
