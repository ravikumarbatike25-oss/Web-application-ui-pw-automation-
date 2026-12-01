import { test } from '@playwright/test';


test.use({storageState: 'autologincred.json'});

//we can use as below also instead of test.use({storageState: 'autologin.json'});
// test('storage state account', async ({ browser }) => {
//     const context = await browser.newContext({ storageState: 'autologin.json' });
//     const page = await context.newPage();
//     // ...
// });


test('storage state account', async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/edit');
    await page.waitForTimeout(5000);

})

test('Desktops page',  async({page})=>{
    page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=20');
    await page.waitForTimeout(5000);

})
test('home page', async({page})=>{
    page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home');
    await page.waitForTimeout(5000);
})
