const { test, expect } = require('@playwright/test');

test('Dropdown', async ({ page }) => {
  await page.goto('https://www.abhibus.com/operator/5983/red-bus-travels');
  await page.locator("//input[@placeholder='Leaving From']").fill("Goa");
  await page.waitForSelector("//div[contains(@class,'container leaving-from')]//div[contains(@class,'text-neutral-800 col')]");
  
  const fromCity = await page.$$("//div[contains(@class,'container leaving-from')]//div[contains(@class,'text-neutral-800 col')]");

  
  for (const val of fromCity) {
    const value = await val.textContent();   // ✅ corrected
    console.log(value);
  }

  await page.waitForTimeout(5000); // ✅ corrected
});