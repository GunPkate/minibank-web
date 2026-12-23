import { expect, test } from "./app";

test("pages send the security headers", async ({ app }) => {
  const headers = async () =>
    (await app.page.request.get("/transfers")).headers();
  const first = await headers();
  const policy = first["content-security-policy"];
  expect(policy).toContain("default-src 'self'");
  expect(policy).toContain("frame-ancestors 'none'");
  expect(policy).not.toMatch(/unsafe-inline|unsafe-eval/);
  expect(first["x-content-type-options"]).toBe("nosniff");
  expect(first["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(first["strict-transport-security"]).toContain("max-age=");
  expect(first["x-powered-by"]).toBeUndefined();
  // A new nonce for every page load
  expect((await headers())["content-security-policy"]).not.toBe(policy);
});

test("an injected inline script does not run", async ({ app }) => {
  const ran = await app.page.evaluate(() => {
    const script = document.createElement("div");
    script.innerHTML = `<img src="x" onerror="window.hacked = true">`;
    document.body.append(script);
    return new Promise((done) =>
      setTimeout(() => done("hacked" in window), 300),
    );
  });
  expect(ran).toBe(false);
});

test("nothing is kept in browser storage, and the session cookie is hidden", async ({
  app,
}) => {
  const seen = await app.page.evaluate(() => ({
    local: localStorage.length,
    session: sessionStorage.length,
    cookie: document.cookie,
  }));
  expect(seen).toEqual({ local: 0, session: 0, cookie: "" });
});

test("an unknown address says so and leads back", async ({ app }) => {
  const response = await app.page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await app.page.getByRole("link", { name: "Back to overview" }).click();
  await expect(
    app.page.getByRole("heading", { level: 1, name: "Overview" }),
  ).toBeVisible();
});
