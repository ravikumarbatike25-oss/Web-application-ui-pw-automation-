import { test, expect, Page, Browser, chromium, firefox, webkit } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();
  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

//using destructuring to get the page and title
test('Google page', async ({page})=>{
  await page.goto('https://www.google.com');
  let title:string =await page.title();
  console.log(title);
  let url:string=page.url();
  console.log(url);
});

//its a browser context concept in playwright, it will open a new tab and execute the code in the new tab
test('google test', async ({ browser }) => {
  let page:Page = await browser.newPage();
  await page.goto('https://google.com');
  let title: string = await page.title();
  console.log(title);
  let pageUrl: string = page.url();
  console.log(pageUrl);

});

//This is the way to open a browser and execute the code in the browser without using destructuring
test('Open browser without destructuring', async ({ }) => {
    // Open browser
    //let browser: Browser = await chromium.launch({channel: 'msedge',headless: false});
    let browser: Browser= await webkit.launch({headless: false});
    // Create a new page
    let page: Page = await browser.newPage();
    // Enter the URL
    await page.goto('https://google.com');
    // Get the title
    let title: string = await page.title();
    console.log(title);
    // Get the URL
    let pageUrl: string = page.url();
    console.log(pageUrl);
    // Close browser
    //await browser.close();
});

test('Highlight element', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  const searchBox = page.getByRole('textbox', { name: /search/i });
  await searchBox.highlight();
  await page.pause();
});

test('Type text sequentially', async ({ page }) => {
  await page.goto('https://www.google.com');
  const searchBox = page.getByRole('combobox', { name: /search/i });
  await searchBox.pressSequentially('Playwright');
});

