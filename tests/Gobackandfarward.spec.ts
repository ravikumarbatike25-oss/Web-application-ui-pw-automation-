import test from "@playwright/test";

test('Image validation', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register", {waitUntil: 'load'});
    await page.getByAltText('naveenopencart').click();
    let title=await page.title();
    console.log(title);
    await page.waitForTimeout(5000);
    await page.goto("https://www.google.com");
    let ti=await page.title();
    console.log(ti);
    await page.waitForTimeout(5000);
    await page.goBack();
    let title1=await page.title();
    console.log(title1);
    await page.waitForTimeout(5000);
    await page.goForward();
    let title2=await page.title();
    console.log(title2);
});