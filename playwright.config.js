// @ts-check
const { defineConfig, devices } = require('@playwright/test');

// This app has no build step and no bundled dev server — it's a single
// static HTML file. We serve the repo root with Python's stdlib http.server
// (already a project dependency for the release-zip workflow) rather than
// adding another npm package just to host one file.
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'python -m http.server 4173',
    url: 'http://127.0.0.1:4173/fh6-random-race-gen.html',
    reuseExistingServer: true,
    timeout: 10_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
