---
paths:
  - "src/components/**"
  - "src/app/**"
---

# Breaking UI into small pieces

| Level       | What it is                                | Lives in                                                    | Example                   |
| ----------- | ----------------------------------------- | ----------------------------------------------------------- | ------------------------- |
| 0 Token     | A color, size or shadow                   | `src/app/globals.css`                                       | `brand-500`, `text-title` |
| 1 Primitive | One control, no business meaning          | `components/ui/`                                            | `Button`, `Badge`         |
| 2 Item      | A few primitives showing one thing        | Section folder, or `components/shared/` if two pages use it | `metric-card.tsx`         |
| 3 Section   | One card or block with its data and state | `app/<page>/_sections/<section>/`                           | `recent-orders/`          |
| 4 Page      | Title and grid of sections                | `app/<page>/page.tsx`                                       | `dashboard/`              |

A piece only imports from levels below it.

## What each level may do

- **Primitive**: `cva` variants, `cn()`, accepts `className`. No data, no outer margin.
- **Item**: takes props and renders them. No fetching.
- **Section**: owns its state and data. Passes plain props down.
- **Page**: layout only. No tables, forms or chart options. Sets `metadata` with the title.

Server and client components: `nextjs.md`.

## Split when any is true

- JSX inside a `.map()` is longer than about 10 lines.
- A part has its own state, or its own loading, empty or error view.
- You need a comment to say what the block is.
- The file passes 150 lines (primitives are exempt).

Do not split a piece that is used once, has no state and is under about 10 lines.

## Plan format

Mark each piece `new` or `reuse`:

```text
Page: Invoices  /invoices
├── Section: summary (new)
│   └── metric-card ×3 (reuse)
└── Section: invoice-list (new)
    ├── card-header (new) → title, Button outline
    ├── invoice-row (new) → Avatar, Badge
    └── states: loading, empty, error
Primitives needed: Button, Badge, Avatar, Input
```

## Shape

| Job                   | Class                                                              |
| --------------------- | ------------------------------------------------------------------ |
| Card                  | `rounded-2xl border border-line bg-surface-card p-5 md:p-6`        |
| Control radius        | `rounded-lg`                                                       |
| Pill, avatar          | `rounded-full`                                                     |
| Control height        | `h-9` small, `h-10` default, `h-11` large and inputs               |
| Menu, popover, dialog | `rounded-2xl border border-line bg-surface-overlay shadow-overlay` |

Cards use a border, not a shadow. Padding and gaps are in `spacing.md`.
