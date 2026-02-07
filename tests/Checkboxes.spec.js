const {test, expect}=require('@playwright/test'); 
test('Checkbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
//_______________________________________________________________________________________________________________
//single checkbox or specific checkbox
//------await page.locator("//input[@id='monday' and @type='checkbox']").check();
//---await page.check("//input[@id='monday' and @type='checkbox']");
//await expect(await page.locator("//input[@id='monday' and @type='checkbox']")).toBeChecked();
//await expect(await page.locator("//input[@id='monday' and @type='checkbox']")).isChecked().toBeTruthy();
///await expect(await page.locator("//input[@id='sunday' and @type='checkbox']")).isChecked().toBeFlasy();

//_______________________________________________________________________________________________________________
//Multiple checkboxes --using array:
const multiCheckArray=["//input[@id='monday' and @type='checkbox']","//input[@id='sunday' and @type='checkbox']"
,"//input[@id='wednesday' and @type='checkbox']"]
for(const locator of multiCheckArray )
{
await page.locator(locator).check();

}
await page.waitForTimeout(5000);

for(const locator of multiCheckArray){
    if(await page.locator(locator).isChecked()){
await page.locator(locator).uncheck();

    }
}
})