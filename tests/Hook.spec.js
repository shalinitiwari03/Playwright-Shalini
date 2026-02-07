const { test,expect } = require("@playwright/test");
test("softAssertion", async({page})=>{
    await page.goto('https://www.demoblaze.com/index.html');

    //login
    await page.locator(" //a[@id='login2']").click();
    await page.fill("[id='loginusername']","pavanol");
    await page.fill("[id='loginpassword']","test@123")
    await page.click("//button[normalize-space()='Log in']");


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

    //logout
    await page.click("//a[normalize-space()='Log out']");
     
    await page.waitForTimeout(5000);

})