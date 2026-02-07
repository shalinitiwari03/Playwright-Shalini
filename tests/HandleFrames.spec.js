const { test, expect } = require('@playwright/test');

test('Dropdown', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');
 const AllFrameNumbers= await page.frames();
  console.log("Number of frmaes are:",AllFrameNumbers.length );
  /*
  // Approach 1 by name or URL
  //const Frame1ByName=await page.frame(name);
  const Frame1ByURL=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
await Frame1ByURL.fill("[name='mytext1']","Hello");
*/
//Approach 2nd by Framelocator
const FrameByLocator=await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']");
FrameByLocator.fill("Hello");
  await page.waitForTimeout(5000); 
});