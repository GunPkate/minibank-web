import { test as base, expect, type Page } from "@playwright/test";

/**
 * App driver: the ONLY file that knows how the app is reached and how server answers are faked.
 * Specs use roles, labels and visible text only, so a full visual redesign keeps them green.
 *
 * The fake bank (mock-server/) answers all requests. Tests choose what it answers.
 */
export type Outcome = "COMPLETED" | "FAILED" | "UNKNOWN";
type PageName = "Overview" | "Accounts" | "Transfers" | "Notifications";

export const pages: { path: string; heading: PageName }[] = [
  { path: "/", heading: "Overview" },
  { path: "/accounts", heading: "Accounts" },
  { path: "/transfers", heading: "Transfers" },
  { path: "/notifications", heading: "Notifications" },
];

export const test = base.extend<{ app: App }>({
  app: async ({ page }, provide) => {
    const app = new App(page);
    await app.open("/");
    await provide(app);
  },
});
export { expect };

export class App {
  constructor(readonly page: Page) {}

  /** Opens an address and waits until its data is there. */
  async open(path: string) {
    await this.page.goto(path);
    await expect(this.page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(this.page.getByText("Loading…")).toHaveCount(0);
  }

  nav(name: PageName) {
    return this.page
      .getByRole("navigation", { name: "Main" })
      .getByRole("button", { name: new RegExp(`^${name}`) });
  }

  async goTo(name: PageName) {
    await this.nav(name).click();
    await expect(
      this.page.getByRole("heading", { level: 1, name }),
    ).toBeVisible();
  }

  transferDrawer() {
    return this.page.getByRole("dialog", { name: "New transfer" });
  }

  async openTransfer() {
    await this.page
      .getByRole("banner")
      .getByRole("button", { name: /New transfer/ })
      .click();
    await expect(this.transferDrawer()).toBeVisible();
    return this.transferDrawer();
  }

  /** Decides what the backend answers to POST /v1/transfers. */
  async serverWillAnswer(outcome: Outcome) {
    await this.page.route("**/v1/transfers", async (route) => {
      const request = route.request();
      if (request.method() !== "POST") return route.fallback();
      await route.continue({
        headers: { ...request.headers(), "x-mock-outcome": outcome },
      });
    });
  }

  /** Makes one address answer with an error, until `stop` is called. */
  async serverWillFail(method: string, url: string, status: number, code = "") {
    const keys: (string | undefined)[] = [];
    await this.page.route(url, async (route) => {
      const request = route.request();
      if (request.method() !== method) return route.fallback();
      keys.push(request.headers()["idempotency-key"]);
      if (status === 0) return route.abort();
      await route.fulfill({ status, json: { code, trace: "SQLException" } });
    });
    return { keys, stop: () => this.page.unroute(url) };
  }

  async fillTransfer(to: string, amount: string, from?: string) {
    const d = this.transferDrawer();
    if (from) await d.getByLabel("From").selectOption(from);
    await d.getByLabel("To account number").fill(to);
    await d.getByLabel("Amount").fill(amount);
  }

  async send(to: string, amount: string, outcome: Outcome = "COMPLETED") {
    await this.openTransfer();
    await this.serverWillAnswer(outcome);
    await this.fillTransfer(to, amount);
    await this.transferDrawer()
      .getByRole("button", { name: "Review transfer" })
      .click();
    await this.transferDrawer()
      .getByRole("button", { name: /^Send / })
      .click();
  }

  /** Shown on the result screen; also sent as the Idempotency-Key header. */
  async requestKey() {
    return (
      await this.transferDrawer()
        .getByTitle("Idempotency-Key header")
        .textContent()
    )?.trim();
  }

  /** The bank settles every UNKNOWN transfer. The app must find out by itself, by polling. */
  async settleUnknownAsCompleted() {
    await this.page.request.post("/v1/mock/settle");
    await this.page.waitForResponse(
      async (response) =>
        /\/v1\/transfers\/[^/]+$/.test(response.url()) &&
        (await response.json()).status === "COMPLETED",
      { timeout: 10_000 },
    );
    await this.page.keyboard.press("Escape"); // closes the details
    await expect(
      this.page.getByRole("dialog", { name: "Transfer details" }),
    ).toBeHidden();
  }
}
