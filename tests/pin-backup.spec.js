const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/fh6-random-race-gen.html');
});

test('Back up pins downloads a .json file', async ({ page }) => {
  // Map is open by default, so no click is needed to reveal it.
  await page.locator('.nav-btn[data-pane="tracks"]').click();
  await page.locator('.track-chip').first().click();

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#mapSide').getByRole('button', { name: 'Back up pins' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toMatch(/\.json$/);
});
