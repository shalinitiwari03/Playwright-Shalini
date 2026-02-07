const{test,expect}=require('@playwright/test');
test('inputbox',async({page})=>{
await page.goto('https://demoqa.com/automation-practice-form');
//____________________________________________________________________
//Input box first name:
//validate first
await expect(page.locator("//input[@id='firstName']")).toBeVisible();
await expect(page.locator("//input[@id='firstName']")).toBeEmpty();
await expect(page.locator("//input[@id='firstName']")).toBeEnabled()
await expect(page.locator("//input[@id='firstName']")).toBeEditable();


//Two methods to fill
await page.locator("//input[@id='firstName']").fill("Shalini");
await page.fill("//input[@id='firstName']","Shalini");

await page.waitForTimeout(50000); //pausing the execution




})