const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/fh6-random-race-gen.html');
});

test('picking a track from the Track list jumps to it on the Map', async ({ page }) => {
  // Map is open by default (see the next test) — opening Tracks stacks
  // alongside it rather than replacing it, so no extra click is needed
  // to see the pin update.
  await page.locator('.nav-btn[data-pane="tracks"]').click();
  await expect(page.locator('#pane-tracks')).toBeVisible();

  const firstChip = page.locator('.track-chip').first();
  const trackName = await firstChip.getAttribute('data-track');
  await firstChip.click();

  // Picking a track updates the Track nav button's summary value.
  await expect(page.locator('.nav-btn[data-pane="tracks"] .nav-v')).toContainText(trackName);
  await expect(page.locator('#pane-map')).toBeVisible();
  await expect(page.locator('#mapSide')).toContainText(trackName);
});

test('Map opens by default with no other pane open', async ({ page }) => {
  await expect(page.locator('#pane-map')).toBeVisible();
  for (const pane of ['#pane-race', '#pane-type', '#pane-class', '#pane-tracks']) {
    await expect(page.locator(pane)).toBeHidden();
  }
});
