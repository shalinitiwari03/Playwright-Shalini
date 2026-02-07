const{test,expect}=require("@playwright/test");
test('MultiselectDrop',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');
//___________________________________________________________________
//Select multiple options from multiselect dropdown
await page.selectOption('#colors',['Blue', 'Red', 'Green']);
await page.waitForTimeout(5000);
//____________________________________________________________________
//Assertions
//Check number of options in dropdown
const countNumber=await page.locator('#colors option');
await expect(countNumber).toHaveCount(7);
//____________________________________________________________________
//Check number of option in multiselect dropdown using array
const checkCount=await page.$$('#colors option');
console.log("Number of options :",checkCount.length);
await expect(checkCount.length).toBe(7);
//______________________________________________________________________
//presence of specific value in the dropdown using array
const specificValue=await page.locator('#colors').textContent();
await expect(specificValue.includes('Blue')).toBeTruthy();
await expect(specificValue.includes('Indigo')).toBeFalsy();
/*for(const options of specificValue){

    const value=options.textContent();
    await expect().
}*/

})