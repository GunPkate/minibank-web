import { expect, pages, test } from "./app";

test("every page opens with its title and without errors", async ({ app }) => {
  const errors: string[] = [];
  app.page.on("pageerror", (error) => errors.push(error.message));
  // Also catches scripts and styles that the security policy blocks
  app.page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  for (const { path, heading } of pages) {
    await app.open(path);
    await expect(
      app.page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("NFR-02 no page scrolls sideways", async ({ app }) => {
  for (const { path } of pages) {
    await app.open(path);
    await expect(app.page.getByRole("heading", { level: 1 })).toBeVisible();
    const overflow = await app.page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("NFR-02 the menu opens and closes on a phone", async ({ app }) => {
  test.skip((app.page.viewportSize()?.width ?? 0) > 1000, "phones only");
  await app.page.getByRole("button", { name: "Open menu" }).click();
  await app.goTo("Accounts");
  await expect(app.page.getByRole("dialog", { name: "Menu" })).toBeHidden();

  const drawer = await app.openTransfer();
  await expect(drawer).toBeInViewport({ ratio: 1 });
});
