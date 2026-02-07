const{test,expect}=require('@playwright/test');
test('RadioButton',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator("//input[@id='male']").check();

await expect(page.locator("//input[@id='male']")).toBeChecked();
//await expect(page.locator("//input[@id='male']")).isChecked().toBeTruthy();

//await expect(page.locator("//input[@id='female']")).isChecked().toBeFalsy();



//await page.locator("//input[@id='gender-radio-1']").check(); 
//await page.check("//input[@id='gender-radio-1']");


/*const abc=await page.getByLabel('Male')
await abc.check();
await expect(abc).toBeChecked();*/

await page.waitForTimeout(5000);

})