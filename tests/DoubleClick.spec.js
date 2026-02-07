const{test,expect}=require('@playwright/test');

test('DoubleClick',async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
const f1=await page.locator("//button[normalize-space()='Copy Text']");
await f1.dblclick ();
const f2=await page.locator("input[id='field2']");
await expect(f2).toHaveValue("Hello World!");
await page.waitForTimeout(5000);
}

)