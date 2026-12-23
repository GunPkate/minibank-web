---
paths:
  - "src/app/**"
---

# Sections per page

Use these as the starting plan. Drop a section with no real content. Above 7 sections, split the page or use tabs.

| Page type           | Sections | Typical order                                                         |
| ------------------- | -------- | --------------------------------------------------------------------- |
| Dashboard           | 4–6      | metrics → main chart → secondary chart → recent list                  |
| List                | 1–2      | summary (optional) → table with search, filter, pagination            |
| Detail              | 2–4      | header with status and actions → main info → related items → activity |
| Form or create      | 1–3      | one section per group of related fields → actions                     |
| Settings or profile | 3–5      | personal → security → preferences → danger zone last                  |
| Sign in or sign up  | 1        | title, form, link to the other page                                   |
| 404 or error        | 1        | message, one button back                                              |

## Desktop grid

Use `grid grid-cols-12 gap-4 md:gap-6`. Everything is `col-span-12` on phones.

| Content                                  | Columns from `xl`                         |
| ---------------------------------------- | ----------------------------------------- |
| Table with 5 or more columns, wide chart | 12                                        |
| Main chart beside a small card           | 7 + 5 or 8 + 4                            |
| Two equal cards                          | 6 + 6                                     |
| Metric cards                             | own grid: `sm:grid-cols-2 xl:grid-cols-4` |

## Section folder

```text
app/dashboard/_sections/recent-orders/
├── index.tsx        # card, state, composition
├── card-header.tsx  # title and actions
├── order-row.tsx    # one repeated item
├── data.ts          # mock data
└── types.ts
```

Create only the files the section needs. Add `schema.ts` for a form.
Each section has one title and at most one primary button. Each page has one `h1`.
