/*
page.getByAltText()to locate an element, usually image, by its text alternative.(image)
page.getByPlaceholder()to locate an input by placeholder.(input box)
___________________________________________________________________________
page.getByRole()to locate by explicit and implicit accessibility attributes.(kind of role attribute performing)
page.getByText()to locate by text content.
_______________________________________________________________________________
page.getByLabel()to locate a form control by associated label's text.
page.getByTitle()to locate an element by its title attribute.
page.getByTestId()to locate an element based on its data-testid attribute (other attributes can be configured)
*/



const { test, expect } = require('@playwright/test');

test('locator-builtin',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{ timeout: 60000 });
//______________________________________________________________________________________________
//page.getByAltText()to locate an element, usually image, by its text alternative.(image)
const logo=await page.getByAltText('company-branding');
await expect(logo).toBeVisible();
//______________________________________________________________________________________________
//page.getByPlaceholder()to locate an input by placeholder.(input box)
await page.getByPlaceholder('Username',{ timeout:60000 }).fill('Admin');
await page.getByPlaceholder('password',{ timeout: 60000 }).fill('admin123');
//______________________________________________________________________________________________
//page.getByRole()to locate by explicit and implicit accessibility attributes.(based on any kind of role attribute performing)
await page.getByRole('button',{type: 'submit'}).click();

//______________________________________________________________________________________________
//page.getByText()to locate by text content.
/* const text=await page.getByText( 'John Doe');
await expect(text).toBeVisible();*/
//await expect(await page.getByText( 'John Doe')).toBeVisible();

//When text keep changing with each login, u can get current text using textContent(); and then put it into a variable.
const name=await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
await expect(page.getByText(name)).toBeVisible();


})