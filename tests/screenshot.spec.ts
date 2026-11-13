import { test, expect } from '@playwright/test';

test('screenshot test', async ({ page }) => {

  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

  // Full page screenshot
  await page.screenshot({path: 'RegisterPage.png',fullPage: true});
  // Only visible area screenshot
  //await page.screenshot({ path: 'RegisterPageV1.png' });
  // Element screenshot
  await page.getByAltText('naveenopencart').screenshot({path: 'logo.png'});

  // Attach screenshot to test report, it will be displayed in the test report after the test execution
const screenshot = await page.screenshot({ fullPage: true });
  await test.info().attach('register page', {body: screenshot, contentType: 'image/png' });
});