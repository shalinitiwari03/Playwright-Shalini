const { test, expect } = require("@playwright/test");
const { table } = require("console");

test("Pagetable", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  //await page.fill('#datepicker','10/01/2025');
  await page.locator('#datepicker').click();

  const year = 2026;
  const month = 'april';
  const date = 10;

  //Approach 1: Using while loop
  while (true) {
    const CurrentYear = await page.locator('.ui-datepicker-year').textContent();
    const CurrentMonth = await page.locator('.ui-datepicker-month').textContent();

    if (CurrentYear == year && CurrentMonth == month) {
      break;
    }
    await page.waitForTimeout(5000);
    // page.waitForSelector('.ui-datepicker-calendar', { state: 'visible' });
await page.locator('[title="Next"]').click();
    
    

    const Alldates = await page.$$('//a[@class="ui-state-default"]');
    for (const dt of Alldates) {
      if (await dt.textContent() == date.toString()) {
        await dt.click();
      }
    }
  }
  
//Approach 2: Selection without while loop
  await page.click(`//a[@class='ui-state-default'][text()='${date}']`);

  await page.waitForTimeout(5000);
});
