# Page samples

Exact copies of the 17 pages in the TailAdmin React dashboard, with the components, icons, text and images they need. Reference only: the new project never imports from this folder.

To see them running:

```bash
cd page-sample
npm install
npm run dev
```

## Which file is which page

| Page          | URL              | File under `src/pages/`                | Sections |
| ------------- | ---------------- | -------------------------------------- | -------- |
| Dashboard     | `/`              | `main/dashboard/ecommerce/index.tsx`   | 6        |
| Profile       | `/profile`       | `main/profile/index.tsx`               | 4        |
| Calendar      | `/calendar`      | `main/calendar/index.tsx`              | 1        |
| Form elements | `/form-elements` | `main/forms/form-elements/index.tsx`   | 10       |
| Basic tables  | `/basic-tables`  | `main/tables/basic-tables/index.tsx`   | 5        |
| Blank         | `/blank`         | `main/pages/blank/page.tsx`            | 1        |
| 404           | `/error-404`     | `main/pages/error-404/page.tsx`        | 1        |
| Sign in       | `/signin`        | `others/auth/sign-in/page.tsx`         | 4        |
| Sign up       | `/signup`        | `others/auth/sign-up/page.tsx`         | 4        |
| Bar chart     | `/bar-chart`     | `others/charts/bar-chart/index.tsx`    | 1        |
| Line chart    | `/line-chart`    | `others/charts/line-chart/index.tsx`   | 1        |
| Alerts        | `/alerts`        | `others/ui-elements/alerts/index.tsx`  | 5        |
| Avatars       | `/avatars`       | `others/ui-elements/avatars/index.tsx` | 5        |
| Badges        | `/badge`         | `others/ui-elements/badges/index.tsx`  | 9        |
| Buttons       | `/buttons`       | `others/ui-elements/buttons/index.tsx` | 4        |
| Images        | `/images`        | `others/ui-elements/images/index.tsx`  | 3        |
| Videos        | `/videos`        | `others/ui-elements/videos/index.tsx`  | 4        |

The sidebar and header are in `src/components/layout/app-layout/`. The sign-in frame is `src/pages/others/auth/layout.tsx`.

TailAdmin is MIT licensed. Keep `LICENSE.md` with this folder and with any project that reuses the code.
