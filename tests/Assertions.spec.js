const{test,expect}=require('@playwright/test');

test('AssertionTest',async({page})=>{
//__________________________________________________________________________
//open app URL
//1)expect(page) to have URL
await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');
await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');
//__________________________________________________________________________
//2)expect(page) to have Tittle
await expect(page).toHaveTitle('nopCommerce demo store. Register');
//__________________________________________________________________________
//3)expect(page) to Be Visible
await expect(page.locator('.header-logo')).toBeVisible();

const logo= await page.locator('.header-logo');
await expect(logo).toBeVisible();
//__________________________________________________________________________
//4)expect(page) toBeEnabled
const searchbox=await page.locator('#small-searchterms');
await expect(searchbox).toBeEnabled();
//__________________________________________________________________________
//5)expect(page) toBeChecked()
const maleRadio = page.locator('#gender-male');
await maleRadio.click();
await expect(maleRadio).toBeChecked();


const newscheck=await page.locator('#Newsletter');
//maleradiosEnabled.click();
await expect(newscheck).toBeChecked();
//__________________________________________________________________________
//6)expect(page) toHaveAttribute()
const regbtn=await page.locator('#register-button');
await expect(regbtn).toHaveAttribute('type','submit');
//__________________________________________________________________________
//7)expect(page) toHaveText()  Element matches Text
const textmatch=await page.locator('.page-title');
await expect(textmatch).toHaveText('Register');
await expect(await page.locator('.page-title')).toHaveText('Register');

//__________________________________________________________________________
//8)expect(page) toContainText() Element matches contains
await expect(await page.locator('.page-title')).toContainText('Reg'); //Here we passed Partail value of above text Register
//__________________________________________________________________________
//9)expect(page) toHaveValue() Element matches contains
const val=await page.locator('#Email');
val.fill('Shalini@123');
await expect(val).toHaveValue('Shalini@123');

//__________________________________________________________________________
//9)expect(page) toHaveCount() will check the count or length of dropdown is correct or not


//__________________________________________________________________________
//10)expect(page).not. it will work just opposite
// 10) expect().not — it works as the opposite condition (negative assertion)
const vali = await page.locator('#Email');
await vali.fill('Shalini@123');
await expect(vali).not.toHaveValue('Shalini@');




})