// import { firefox, webkit, type Browser } from "@playwright/test";
// // To launch safari bundled browser
// // const browser: Browser = await webkit.launch({ headless: false});
// // const page = await browser.newPage(); // To create a new page
// // await page.goto('https://www.google.com');


// // To launch firefox bundled browser

// const browser: Browser = await firefox.launch({headless: false});
// const page = await browser.newPage();
// await page.goto('https://www.google.com');

//To open browser contexts 
import { chromium, webkit, firefox } from '@playwright/test';
async function testUsers() {

    const browser = await firefox.launch({
        headless: false
    });

    // User A
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();

    // User B
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
    
    await page1.goto('https://example.com');
    await page2.goto('https://www.google.com');
    await page1.pause();
    await page2.pause();
    await browser.close();
}
testUsers();
