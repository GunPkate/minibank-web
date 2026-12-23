---
paths:
  - "src/**/*.{tsx,css}"
---

# Spacing

Base unit is 4px: the number in the class × 4 = pixels. Use only these steps for padding, margin and gap.

| Step  | Pixels | Use for                                                                |
| ----- | ------ | ---------------------------------------------------------------------- |
| `0.5` | 2      | Vertical padding in a badge                                            |
| `1`   | 4      | Title to its description, stacked menu items                           |
| `1.5` | 6      | Label to input, input to error message, icon to text in small controls |
| `2`   | 8      | Icon to text, buttons in a row                                         |
| `3`   | 12     | Avatar to text, table cell vertical                                    |
| `4`   | 16     | Between form fields, page padding on phones, grid gap on phones        |
| `5`   | 20     | Card padding on phones, card header to body                            |
| `6`   | 24     | Card padding from `md`, between sections, page padding from `md`       |
| `8`   | 32     | Between groups inside a long form                                      |
| `12`  | 48     | Empty state vertical padding                                           |
| `16`  | 64     | Status and landing pages only                                          |

## Padding by piece

| Piece                        | Class                                            |
| ---------------------------- | ------------------------------------------------ |
| Page container               | `p-4 md:p-6`                                     |
| Card                         | `p-5 md:p-6`                                     |
| Dialog                       | `p-5 md:p-6`                                     |
| Popover, menu                | `p-3`                                            |
| Menu item                    | `px-3 py-2`                                      |
| Table cell                   | `px-5 py-3 md:px-6`                              |
| Button small, default, large | `px-3`, `px-4`, `px-5` (height comes from `h-*`) |
| Input                        | `px-4`                                           |
| Badge                        | `px-2 py-0.5`                                    |
| Empty state                  | `px-5 py-12`                                     |

A card that holds a table has no padding of its own; its header and cells carry it, so row lines reach the card edge.

## Gap by relationship

| Between                      | Class            |
| ---------------------------- | ---------------- |
| Page title and first section | `mb-6`           |
| Sections, cards              | `gap-4 md:gap-6` |
| Card header and body         | `gap-5`          |
| Form fields                  | `gap-4`          |
| Label, input, message        | `gap-1.5`        |
| Title and description        | `gap-1`          |
| Buttons in a row             | `gap-2`          |

## Rules

- Closer means more related: the space inside a group is always smaller than the space around it.
- The parent sets the space with `gap-*`. Children have no outer margin. `mb-6` under the page title is the only exception.
- Use `gap-*`, not `space-x-*` or `space-y-*`.
- When a sample page uses another value, take the nearest step here.
- No `p-[13px]` and no steps outside the table. Between two steps, take the smaller one inside a control and the larger one between blocks.
- Only two spacing changes across breakpoints: phone and `md`.
- Touch targets are at least 40px high on phones. Use `h-10` or taller.
- These steps are for spacing. Widths, heights and icon sizes may use other values.
