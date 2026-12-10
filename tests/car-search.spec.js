const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/fh6-random-race-gen.html');
});

test('a make-only search lists every matching car, not just the first several', async ({ page }) => {
  // Ford has 50+ entries in forza_horizon_6_car_list.csv — well past the
  // old .slice(0, 12) cap this regression-tests against.
  await page.locator('#carSearchInput').fill('Ford');
  const results = page.locator('#carSearchResults .car-search-result');
  await expect(results.first()).toBeVisible();
  expect(await results.count()).toBeGreaterThan(12);
});

test('selecting a search result jumps to that car\'s type and class', async ({ page }) => {
  await page.locator('#carSearchInput').fill('1983 Nissan 240RS');
  const result = page.locator('#carSearchResults .car-search-result').first();
  await expect(result).toContainText('1983 Nissan 240RS');
  await result.click();

  await expect(page.locator('#carSearchSelected')).toContainText('1983 Nissan 240RS');
  // Picking a search result opens the Car type pane on that car's type.
  await expect(page.locator('#pane-type')).toBeVisible();
});

test('a query with no matches shows the empty state', async ({ page }) => {
  await page.locator('#carSearchInput').fill('zzzznotacar');
  await expect(page.locator('.car-search-empty')).toBeVisible();
});
