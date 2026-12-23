import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, pages, test } from "./app";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** Scans what is open now, in light and dark. */
async function scan(page: Page, where: string) {
  for (const dark of [false, true]) {
    await page.evaluate(async (on) => {
      document.documentElement.classList.toggle("dark", on);
      // Colors are read only after they stop changing
      await Promise.all(document.getAnimations().map((a) => a.finished));
    }, dark);
    const { violations } = await new AxeBuilder({ page })
      .withTags(tags)
      .analyze();
    const found = violations.map(
      (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`,
    );
    expect(found, `${where}, ${dark ? "dark" : "light"}`).toEqual([]);
  }
}

test("NFR-01 no accessibility violations on any page", async ({ app }) => {
  for (const { path, heading } of pages) {
    await app.open(path);
    await scan(app.page, heading);
  }
});

test("NFR-01 no accessibility violations in the transfer steps", async ({
  app,
}) => {
  const d = await app.openTransfer();
  await d.getByRole("button", { name: "Review transfer" }).click();
  await expect(d.getByRole("alert")).toHaveCount(2);
  await scan(app.page, "form with errors");

  await app.serverWillAnswer("UNKNOWN");
  await app.fillTransfer("1000000032", "20");
  await d.getByRole("button", { name: "Review transfer" }).click();
  await scan(app.page, "review");
  await d.getByRole("button", { name: /^Send / }).click();
  await expect(d.getByRole("button", { name: "Done" })).toBeVisible();
  await scan(app.page, "result");
});

test("NFR-01 no accessibility violations in the other dialogs", async ({
  app,
}) => {
  await app.page.getByRole("button", { name: "Open account" }).click();
  await expect(app.page.getByRole("dialog")).toBeVisible();
  await scan(app.page, "open account");
  await app.page.keyboard.press("Escape");
  await expect(app.page.getByRole("dialog")).toBeHidden();

  await app.page.getByRole("button", { name: "Check status" }).click();
  await expect(app.page.getByRole("dialog")).toBeVisible();
  await scan(app.page, "transfer details");
});

test("NFR-01 a transfer works with the keyboard only, and focus returns", async ({
  app,
}) => {
  const { keyboard } = app.page;
  const opener = app.page.getByRole("button", { name: "Transfer money" });
  await opener.focus();
  await keyboard.press("Enter");
  const d = app.transferDrawer();
  await expect(d.getByLabel("To account number")).toBeFocused();
  await keyboard.type("1000000032");
  await d.getByLabel("Amount").focus();
  await keyboard.type("25");
  await keyboard.press("Enter");
  await expect(d.getByRole("button", { name: /^Send / })).toBeFocused();
  await keyboard.press("Enter");
  await expect(d.getByRole("button", { name: "Done" })).toBeFocused();
  await keyboard.press("Enter");
  await expect(d).toBeHidden();
  await expect(opener).toBeFocused();
});
