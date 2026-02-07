const {test,expect}=require('@playwright/test');

test('Dropdown',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
//______________________________________________________________________-
//Multiple ways to select option from dropdown 
//await page.locator('#country').selectOption({label:'India'}); //by lable keyword inside curly bracket with visible text
//await page.locator('#country').selectOption('India');  //by visible text
//await page.locator('#country').selectOption({value:'uk'}); //by value attribute
//await page.locator('#country').selectOption({index:2});  //by index count serial number manually
//await page.selectOption('#country','India'); //by value text
//______________________________________________________________________-
//Assertions:
//check the number of options in dropdown using option keyword--Approach 1
/*const options=await page.locator('#country option')
await expect(options).toHaveCount(10);
await page.waitForTimeout(5000);*/
//__________________________________________________________________________
//check the number of options in dropdown using option and Array--Approach 2
const optionarray=await page.$$('#country option');
console.log('Number of country in dropdown  '+ optionarray.length);
await expect(optionarray.length).toBe(10);
await page.waitForTimeout(5000);
//__________________________________________________________________________
//Check presence of value in dropdown using textContent()
const present=await page.locator('#country').textContent(); 
await expect(present.includes('India')).toBeTruthy();
//___________________________________________________________________________
//Check presence of value in dropdown using enhenced for loop
const optionArray=await page.$$('#country option');
for(const option of optionArray )
{
//console.log(await option.textContent());
const value=await option.textContent();
if(value.includes('France')){

await page.selectOption('#country',value)
break;
}

}

})