import AxeBuilder from "@axe-core/playwright";
import { expect, pages, test } from "./app";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Scans each page as it opens. Menus, dialogs and error messages need their
// own test: open them first, then scan.
for (const theme of ["light", "dark"]) {
  test(`NFR-01 no accessibility violations (${theme})`, async ({ app }) => {
    for (const { path } of pages) {
      await app.open(path);
      await expect(app.page.getByRole("heading", { level: 1 })).toBeVisible();
      await app.page.evaluate(async (dark) => {
        document.documentElement.classList.toggle("dark", dark);
        // Colors are read only after they stop changing
        await Promise.all(document.getAnimations().map((a) => a.finished));
      }, theme === "dark");
      const { violations } = await new AxeBuilder({ page: app.page })
        .withTags(tags)
        .analyze();
      const found = violations.map(
        (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`,
      );
      expect(found, path).toEqual([]);
    }
  });
}
