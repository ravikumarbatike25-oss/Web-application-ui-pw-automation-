import { type Page, test } from '@playwright/test';

test('jquery drop down value test', async ({ page }) => {

  await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
  // Click the dropdown input box
  await page.locator('#justAnInputBox').click();
  // Select "choice 5"
  await page.locator('span.comboTreeItemTitle').filter({ hasText: 'choice 6 2 2' }).first().click();
  await page.locator('span.comboTreeItemTitle').filter({ hasText: 'choice 7' }).first().click();
  await page.pause();
});
//to select multiple choices we have to  use multiple line of code,so to avoid this we can use function By using function
test('jquery drop down with function', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/'); // enter the url
    await page.locator('#justAnInputBox').click();
//select the choices
selectChoice(page, ['choice 5','choice 4','choice 6 2 2','choice 7']);
    await page.pause();

});

//function to select the choices
async function selectChoice(page: Page, choices: string[]): Promise<void> {
    for (let ch of choices) { 
        console.log(ch);
        await page.locator('span.comboTreeItemTitle').filter({ hasText: `${ch}` }).first().click();
    }
}

//Select Auto suggested name
test('Select Auto suggested name', async({page})=>{
    await page.goto('https://www.google.com/');
    await page.getByRole('combobox',{name:'Search'}).fill('playwright');
    await page.locator('.wM6W7d span').filter({hasText:'mcp'}).click();
    await page.pause();
    
});

test('Select Auto suggestion from amozone', async({page})=>{
    await page.goto('https://www.amazon.com/');
    await page.getByRole('searchbox',{name:'Search Amazon'}).fill('iphone');
    await page.locator('.s-suggestion span').filter({hasText: '15'}).first().click();
    await page.pause();
    // await page.locator('.s-suggestion span').filter({hasText: 'charger'}).click();
    // await page.pause();
})
