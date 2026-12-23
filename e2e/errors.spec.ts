import { expect, test } from "./app";

const wrong =
  "Something went wrong on our side. Your money is safe. Try again in a minute.";

test("FR-40 a failed page says what happened and can be tried again", async ({
  app,
}) => {
  const failure = await app.serverWillFail("GET", "**/v1/accounts", 500);
  await app.page.goto("/accounts");
  const alert = app.page.getByRole("main").getByRole("alert");
  await expect(alert).toContainText(wrong);
  await expect(alert).toContainText(/Reference for support: [0-9a-f-]{36}/);
  await expect(app.page.getByText(/SQLException|500/)).toHaveCount(0);

  await failure.stop();
  await alert.getByRole("button", { name: "Try again" }).click();
  await expect(app.page.getByText("Everyday savings")).toBeVisible();
});

for (const [status, code, message] of [
  [401, "", "Your session has expired. Sign in again to continue."],
  [403, "", "You can't do this with this account."],
  [409, "REQUEST_IN_PROGRESS", "This transfer is already being processed."],
  [0, "", wrong],
] as const)
  test(`FR-40 answer ${status || "no connection"} to a transfer is explained`, async ({
    app,
  }) => {
    await app.serverWillFail("POST", "**/v1/transfers", status, code);
    await app.openTransfer();
    await app.fillTransfer("1000000032", "15");
    const d = app.transferDrawer();
    await d.getByRole("button", { name: "Review transfer" }).click();
    await d.getByRole("button", { name: /^Send / }).click();
    await expect(d.getByRole("alert")).toContainText(message);
    await expect(d.getByRole("alert")).toContainText("Reference for support");
  });

test("FR-16 sending again after an error uses the same key", async ({
  app,
}) => {
  const failure = await app.serverWillFail("POST", "**/v1/transfers", 0);
  const d = await app.openTransfer();
  await app.fillTransfer("1000000032", "15");
  await d.getByRole("button", { name: "Review transfer" }).click();
  const send = d.getByRole("button", { name: /^Send / });
  await send.click();
  await expect(d.getByRole("alert")).toBeVisible();
  await send.click();
  await expect(d.getByRole("alert")).toBeVisible();
  expect(failure.keys).toHaveLength(2); // never sent again by itself
  await failure.stop();
  await send.click();
  await expect(d.getByRole("heading", { name: "Money sent" })).toBeVisible();
  expect(new Set([...failure.keys, await app.requestKey()]).size).toBe(1);
});

test("FR-40 a used key offers a new transfer with a new key", async ({
  app,
}) => {
  const failure = await app.serverWillFail(
    "POST",
    "**/v1/transfers",
    422,
    "IDEMPOTENCY_KEY_REUSED",
  );
  const d = await app.openTransfer();
  await app.fillTransfer("1000000032", "15");
  await d.getByRole("button", { name: "Review transfer" }).click();
  await d.getByRole("button", { name: /^Send / }).click();
  await expect(d.getByRole("alert")).toContainText("Start a new transfer");
  await failure.stop();
  await d.getByRole("button", { name: "Start a new transfer" }).click();
  await d.getByRole("button", { name: "Review transfer" }).click();
  await d.getByRole("button", { name: /^Send / }).click();
  await expect(d.getByRole("heading", { name: "Money sent" })).toBeVisible();
  expect(await app.requestKey()).not.toEqual(failure.keys[0]);
});

test("FR-17 a double click sends the transfer once", async ({ app }) => {
  let posts = 0;
  app.page.on("request", (request) => {
    if (request.method() === "POST") posts += 1;
  });
  const d = await app.openTransfer();
  await app.fillTransfer("1000000032", "15");
  await d.getByRole("button", { name: "Review transfer" }).click();
  await d.getByRole("button", { name: /^Send / }).dblclick();
  await expect(d.getByRole("heading", { name: "Money sent" })).toBeVisible();
  expect(posts).toBe(1);
});

test("FR-22 a frozen account offers no second try", async ({ app }) => {
  await app.goTo("Transfers");
  await app.page.getByRole("row", { name: /The account is frozen/ }).click();
  const details = app.page.getByRole("dialog", { name: "Transfer details" });
  await expect(details).toBeVisible();
  await expect(details.getByRole("button", { name: /again/ })).toHaveCount(0);
});
