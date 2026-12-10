const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/fh6-random-race-gen.html');
});

test('rolling a random race fills in all four picks', async ({ page }) => {
  for (const id of ['#rrType', '#rrClass', '#rrRace', '#rrTrack']) {
    await expect(page.locator(id)).toHaveText('Any');
  }

  await page.locator('#randomRace').click();

  for (const id of ['#rrType', '#rrClass', '#rrRace', '#rrTrack']) {
    await expect(page.locator(id)).not.toHaveText('Any');
  }
  // The button relabels itself after the first roll.
  await expect(page.locator('#randomRace')).toContainText('Reroll');
});

test('locking a card keeps its value across a reroll', async ({ page }) => {
  await page.locator('#randomRace').click();
  const lockedType = await page.locator('#rrType').textContent();

  const lockBtn = page.locator('.rr-lock[data-lock="type"]');
  await lockBtn.click();
  await expect(lockBtn).toHaveAttribute('aria-pressed', 'true');

  // Reroll several times; the locked car type must never change.
  for (let i = 0; i < 5; i++) {
    await page.locator('#randomRace').click();
    await expect(page.locator('#rrType')).toHaveText(lockedType);
  }
});

test('Clear all resets every pick back to Any', async ({ page }) => {
  await page.locator('#randomRace').click();
  await page.locator('#clearAll').click();

  for (const id of ['#rrType', '#rrClass', '#rrRace', '#rrTrack']) {
    await expect(page.locator(id)).toHaveText('Any');
  }
  await expect(page.locator('#randomRace')).toContainText('Random race');
});
