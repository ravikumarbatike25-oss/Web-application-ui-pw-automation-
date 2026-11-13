import { test, expect, Locator } from '@playwright/test';

test('SVG Graph element test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('Macbook Pro');
  // Option 1 by using CSS selector
  await page.getByRole('button', { name: 'Search for Products, Brands and More' }).locator('svg[fill="none"]').click();
  // Option 2 by using XPath
  // await page.getByRole('button', { name: 'Search for Products, Brands and More' }).locator('//*[local-name()="svg"]').click();
});

test('SVG Graph element test with XPath', async ({ page }) => {
  await page.goto('https://petdiseasealerts.org/forecast-map');
  await page.waitForTimeout(5000);

  // CSS:
  // svg#map-svg g#regions g.region

  // XPath:
  // //*[local-name()='svg' and @id='map-svg' ]
  // //*[local-name()='g' and @id='regions']
  //   /*[local-name()='g' and @class='region']
  //to get the frame
  let frame = page.frameLocator('iframe[id*="map-instance"]'); // css selector
  let allRegions: Locator[] = await frame.locator('g.region').all();
  let len = allRegions.length;
  console.log('Total number of regions:', len); // 51
  for (let reg of allRegions) { //To iterate over the elements
    let box =await reg.boundingBox(); //To get the bounding box of the element
    let centreX= box!.x + box!.width /2 ; //To get the centre of the element
    let centreY= box!.y + box!.height /2 ;  //To get the centre of the element
    await page.mouse.move(centreX, centreY); //To move the mouse to the centre of the element
    let stateName = await reg.getAttribute('id'); //To get the attribute of the element
    console.log(stateName);
    await page.waitForTimeout(500);
}
 });
