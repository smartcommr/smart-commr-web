import { defineConfig } from "@playwright/test";

// Runs against a production build on :3200, using the locally installed Chrome.
export default defineConfig({
  testDir: "e2e",
  use: { baseURL: "http://localhost:3200", channel: "chrome" },
  webServer: { command: "pnpm start -p 3200", url: "http://localhost:3200", reuseExistingServer: true, timeout: 60_000 },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
