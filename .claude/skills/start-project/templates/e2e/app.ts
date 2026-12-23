import { test as base, expect, type Page } from "@playwright/test";

/**
 * App driver: the only file that knows how the app is reached and how server
 * answers are faked. Tests use roles, labels and visible text only, so a
 * redesign keeps them green.
 */
export const pages = [{ path: "/", heading: "Home" }]; // add every page here

export class App {
  constructor(readonly page: Page) {}

  async open(path: string) {
    await this.page.goto(path);
  }

  /** Fakes one server answer. Example: app.serverWillAnswer("**\/v1/orders", 500) */
  async serverWillAnswer(url: string, status: number, body: unknown = {}) {
    await this.page.route(url, (route) =>
      route.fulfill({ status, json: body }),
    );
  }
}

export const test = base.extend<{ app: App }>({
  app: async ({ page }, provide) => {
    const app = new App(page);
    await app.open("/");
    await provide(app);
  },
});
export { expect };
