import { expect, pages, test } from "./app";

test("FR-01 every page opens with its title and without errors", async ({
  app,
}) => {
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
