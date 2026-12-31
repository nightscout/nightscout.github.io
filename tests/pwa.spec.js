const { test, expect } = require('@playwright/test');

test('documentation survives an offline reload', async ({ page, context }) => {
  await page.goto('/');
  await expect(page.locator('h1').first()).toContainText('Welcome to Nightscout');

  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve) => {
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true });
      });
    }
  });

  await context.setOffline(true);
  await page.reload();

  await expect(page.locator('h1').first()).toContainText('Welcome to Nightscout');
});
