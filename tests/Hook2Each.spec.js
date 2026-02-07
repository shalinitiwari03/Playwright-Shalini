const { test,expect } = require("@playwright/test");

let page;
 //login with before each
 test.beforeEach(async({browser})=>{
     
    page=await browser.newPage();
    await page.goto('https://www.demoblaze.com/index.html');
    await page.locator(" //a[@id='login2']").click();
    await page.fill("[id='loginusername']","pavanol");
    await page.fill("[id='loginpassword']","test@123")
    await page.click("//button[normalize-space()='Log in']");


 })
   
//logout with afterEach
test.afterEach(async()=>{
    await page.click("//a[normalize-space()='Log out']");
    await page.waitForTimeout(5000);
})
    


test("Hook", async({})=>{
    //await page.goto('https://www.demoblaze.com/index.html');

    const product=await page.$$(".hrefch");
    expect(product).toHaveLength(9);


 //Add to the cart
    await page.click("//a[normalize-space()='Samsung galaxy s6']");
    await page.click("//a[normalize-space()='Add to cart']");
    page.on("dialog",async dialog=>{
        expect(dialog.message()).toContain("Product added.");
       await dialog.accept();
       await page.waitForTimeout(5000);
    })

})