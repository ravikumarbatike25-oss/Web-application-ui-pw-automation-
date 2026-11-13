import test from "@playwright/test";

test('Image validation', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByAltText('naveenopencart').click();
    await page.waitForTimeout(5000);
    await page.getByAltText('iPhone').click();
    await page.pause();
});
