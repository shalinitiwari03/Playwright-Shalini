const { test, expect } = require('@playwright/test');

test('Dropdown', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');

  const Frame3byURL=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});
await Frame3byURL.locator("//input[@name='mytext3']").fill("Shalini");
//____________________________________________________________________________
//nested frame
const childFrameee=await Frame3byURL.childFrames();
await childFrameee[0].locator("//div[@id='i6']//div[@class='AB7Lab Id5V1']").check();
await page.waitForTimeout(5000);
})