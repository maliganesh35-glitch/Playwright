import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  // Browser, Context -> page
  await page.goto('https://app.eraser.io/workspace/RwPShwkDJFSywXvEp1OC');
  await expect(page).toHaveTitle(/Playwright \+ AI Mastery/);

});


//npx playwright test "PramodDutta Repo/01_Playwright_Basic/01_example.spec.ts" --headed
// npx playwright show-report --port 9324