const{test,expect}=require("@playwright/test");
const { table } = require("console");

test("Pagetable",async({page})=>{
await page.goto("https://www.freeconvert.com/video-compressor");
await page.waitForSelector("//div[@id='upload-file-button']//input[@id='file']");
await page.locator("//div[@id='upload-file-button']//input[@id='file']").click();
await page.waitForTimeout(5000);




})
