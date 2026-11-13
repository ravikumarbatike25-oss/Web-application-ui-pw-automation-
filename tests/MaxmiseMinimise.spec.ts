import test from "@playwright/test";


//test.use({ viewport: { width: 500, height: 300 } }); //generic way to set the viewport size for all the tests in the file
test('Maximise and Minimise the browser window', async({page})=>{

    //await page.setViewportSize({ width: 600, height: 720 }); //set the viewport size for a single test
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByAltText('naveenopencart').click();
    await page.waitForTimeout(1000);
    //await page.getByAltText('iPhone').click();
    await page.pause();
});