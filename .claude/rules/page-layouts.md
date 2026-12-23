---
paths:
  - "src/pages/**"
  - "src/components/layout/**"
---

# Page layouts

The look every page follows. Use the layout that matches the page. If none fits, start from the nearest one and say which.

## Frame (all pages except sign in and 404)

- **Sidebar:** 290px wide, 90px when collapsed to icons, a slide-in panel below `xl`. Logo on top, then groups with a small uppercase caption. The active item has `bg-brand-soft text-brand-ink`.
- **Header:** sticky, white, one bottom line. Left: sidebar button and search. Right: theme switch, notifications, user menu. Below `xl` the right side opens from a menu button.
- **Page:** title on the left, breadcrumb on the right, `mb-6`, then the sections.

## Pages

| Page             | Sections and grid from `xl`                                                                                                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dashboard        | 12 columns. Row 1: metric cards above the bar chart (7), target card with a half-circle gauge (5). Row 2: line chart (12). Row 3: map or list card (5), recent orders table (7)                                      |
| Profile          | One outer card. Inside, stacked cards: personal information, address, security, danger zone. Each has a title and an outline "Edit" button on the right that opens a dialog                                          |
| Form page        | Two equal columns of cards, one card per group of fields. One column below `xl`                                                                                                                                      |
| Table page       | Cards stacked in one column. In each: header with title, search and filter; table; footer with pages                                                                                                                 |
| Calendar         | One card, full width. Toolbar: previous, next, add button, month name in the center, view menu on the right. A click on a day or event opens a dialog                                                                |
| Chart page       | One card per chart, full width                                                                                                                                                                                       |
| Sign in, sign up | Two halves. Left: back link on top, form centered, `max-w-md`: title, text, two social buttons, "Or" line, fields, full-width button, link to the other page. Right: `bg-brand-950` with the logo, hidden below `lg` |
| 404              | No frame. Centered: large graphic, one sentence, one outline button back                                                                                                                                             |

## Pieces

| Piece       | Look                                                                                                                                                                                    |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Metric card | 48px square icon with `rounded-xl bg-surface-hover`, below it label and value on the left, change badge with an arrow on the right                                                      |
| Card header | Title and optional description on the left, actions on the right. Stacks on phones                                                                                                      |
| Table       | Caption-size header between two lines, row lines, no vertical lines. First column: picture, name, small second line. Status as a soft badge. Scrolls sideways inside its card on phones |
| Dialog      | Title, one line of text, fields, then Cancel (outline) and the main button on the right                                                                                                 |
| Bar chart   | Rounded bars in `brand-500`, no legend for one series, pale horizontal lines only                                                                                                       |
| Line chart  | Smooth lines in `brand-500` and `brand-300`, pale fill below                                                                                                                            |

The look comes from TailAdmin (MIT license): https://github.com/TailAdmin/free-react-tailwind-admin-dashboard. Do not use its logo, name or demo people. If you copy its code, keep its license text.
