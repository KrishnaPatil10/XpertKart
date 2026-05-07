import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "html",
  use: {
    baseURL: "http://localhost:5173", // Your Vite/React URL
    trace: "on-first-retry", // Captures screenshots/video on failure
    screenshot: "only-on-failure",
  },
  // Automatically start your local dev server before starting tests
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
