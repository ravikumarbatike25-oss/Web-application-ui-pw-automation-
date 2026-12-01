import { type Browser, chromium, type Page } from "playwright"; 

(async()=> {
    let browser: Browser = await chromium.launch({headless: false });//Without passing any browser type, it will launch the default CFT browser
    let page: Page = await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    //await page.waitForTimeout(5000);
     await page.pause();
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('ravikumarbrk0@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Ravi12345@');
    await page.pause();
    await page.getByRole('button', { name: 'Login' }).click();
    await page.pause();
    //await page.waitForTimeout(5000);
    //Store the login credentials in a file
    await page.context().storageState({path: 'autologincred.json'});
    await browser.close();
  })();