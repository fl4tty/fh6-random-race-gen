const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/fh6-random-race-gen.html');
});

test('shows a version badge matching the APP_VERSION constant', async ({ page }) => {
  const badge = page.locator('#appVersion');
  await expect(badge).toHaveText(/^v\d+\.\d+\.\d+$/);

  // APP_VERSION is declared with `const` at script scope, so it's not a
  // window property — evaluate it as a bare identifier instead.
  const appVersion = await page.evaluate(() => APP_VERSION);
  await expect(badge).toHaveText(appVersion);
});

test('loads with no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await page.reload();
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});
