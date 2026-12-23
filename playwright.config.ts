import { defineConfig, devices } from "@playwright/test";

/**
 * APP_URL unset -> builds the app and tests it on port 3100
 * APP_URL set   -> tests that address, for example staging
 */
const appUrl = process.env.APP_URL;
const launchOptions = process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : {};

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: appUrl ?? "http://localhost:3100",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    locale: "th-TH",
    timezoneId: "Asia/Bangkok",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 900 },
        launchOptions,
      },
    },
    {
      name: "phone",
      // The behaviour tests use the sidebar, which is a menu on phones
      testMatch: /(a11y|smoke)\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 360, height: 740 },
        launchOptions,
      },
    },
  ],
  webServer: appUrl
    ? undefined
    : {
        command: "npm run build && npm run start -- -p 3100",
        url: "http://localhost:3100",
        env: { FAKE_BANK: "on" },
        timeout: 180_000,
        reuseExistingServer: !process.env.CI,
      },
});
