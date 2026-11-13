import { test } from '@playwright/test';
import { setTimeout } from 'node:timers/promises';

test('right context click test', async ({ page }) => {
  await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
  // Right-click on the button
  await page.getByText('right click me', { exact: true }).click({ button: 'right' });// mouse right click
  await page.pause();
  // Select "Copy" from the context menu
  await page.getByText('Copy', { exact: true }).click();
  await page.pause();
});

test('Menu Sub Menu handlimg with Mouse Hovering test', async ({ page }) => {
  await page.goto('https://www.bigrock.in/');
  await page.locator('[id="Email & Security"]').hover();  //hover on the element
 // await page.getByText('Google Workspace', { exact: true }).first().waitFor({state: 'visible'});//wait for the element to be visible
  await page.getByText('Google Workspace', { exact: true }).first().click();//click on the element
  await page.pause();
  await page.locator('//a[@id="Web Hosting"]').hover();//hover on the element
  await page.getByText('Linux Hosting', {exact: true}).first().click();//click on the element
  await page.pause();
});

test('Level 4Menu Sub Menu handlimg with Mouse Hovering test',async ({ page }) => {
  await page.goto('https://www.bigbasket.com/');
  await page.waitForTimeout(6000);
  page.getByText('Shop by', { exact: true }).nth(1).click();
  await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Beverages' }).hover();
  await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Tea' }).hover();
  //await page.locator('//div[@id="headlessui-menu-items-:R15d956:"]').filter({hasText:'Ground Coffee'}).click();
  await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Ground Coffee' }).click();
  await page.pause();
})

test('Drag and Drop handling', async ({ page }) => {
  await page.goto('https://jqueryui.com/resources/demos/droppable/default.html');
  const source = page.locator('#draggable');
  const target = page.locator('#droppable');
  await source.dragTo(target);
  await page.pause();
});


//Keyboard/Accessibility actions handling
test('KeyBoard/Accessibility actions handling', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

  let firstname = page.getByLabel('First Name') //get the first name field
  await firstname.fill('ravikumar');  //fill the first name

  await page.keyboard.press('Tab'); //press the tab key
  await page.keyboard.type('john'); //fill the last name

  await page.keyboard.press('Tab');
  await page.keyboard.type('rav12m@gmail.com') //fill the email

  await page.keyboard.press('Tab');
  await page.keyboard.type('1234567890'); //fill the phone

  await page.keyboard.press('Tab');
  await page.keyboard.type('Ravi123@'); //fill the password

  await page.keyboard.press('Tab');
  await page.keyboard.type('Ravi123@'); //fill the confirm password

  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space'); //checkbox click
  await page.keyboard.press('Enter');
 console.log('Registration successful', await page.title());
  await page.pause();
});

//copy and paste actions handling
test('KeyBoard/Accessibility copy and paste actions handling', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

  let firstname = page.getByLabel('First Name') //get the first name field
  await firstname.fill('ravikumar');  //fill the first name

  await page.keyboard.press('ControlOrMeta+A'); //select all the text
  await page.keyboard.press('ControlOrMeta+C'); //copy the text

  await page.keyboard.press('Tab');
  await page.keyboard.press('ControlOrMeta+V');
  //await page.pause();
 
  await page.keyboard.press('ControlOrMeta+A'); //select all the text
  await page.keyboard.press('Backspace'); //copy the text

  //hard reset the browser using keyboard
  await page.keyboard.press('ControlOrMeta+Shift+R'); //hard reset the browser
  await page.pause();
});