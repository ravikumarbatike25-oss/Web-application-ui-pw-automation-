import { test, type Locator } from "@playwright/test";

test('Fetch input text and attribute value', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register", {waitUntil: 'load'});
    await page.locator('form').getByRole('textbox', {name: 'First Name'}).pressSequentially('ravikumar',{delay: 200 });
    await page.locator('aside').getByText('Register').click();
});
test('fetch table data', async({page})=>{
    await page.goto("https://qavbox.github.io/demo/webtable/", {waitUntil: 'load'});
    await page.locator('#table01').locator('tr').filter({hasText: 'Coded UI'}).getByRole('checkbox').click();
    await page.locator('#table01').locator('tr').filter({hasText: 'Coded UI'}).getByRole('button', {name: 'Delete'}).click();
    await page.waitForTimeout(5000);
    await page.locator('#table01').locator('tr').filter({hasText :'TFS'}).getByRole('checkbox').click();
    await page.waitForTimeout(5000);
    const age:string = await page.locator('#table02').locator('tr').filter({hasText: 'Sidney'}).locator('td').nth(3).innerText();
    console.log(age);
    await page.waitForTimeout(5000);
   let value:string = await page.locator('#table02').locator('tr').filter({hasText: 'Cara Stevens'}).locator('td').nth(4).innerText();
   console.log(value);
   let data:string[] =await page.locator('#table02').locator('tr').filter({hasText:'Hope Fuentes'}).locator('td').allInnerTexts();
   console.log(data.length);
   for(let e of data){
    console.log(e);
   }
    
    let test2:string[] =await page.locator('#table02').locator('tr').filter({hasText:'Paul Byrd'}).locator('td').allInnerTexts();
    console.log(test2.length);
    for(let e of test2){ // for of loop will print the values of the array
        console.log(e);
    }
    // to get the number of rows in the table
    let l1:Locator[]=await page.locator('#table02 tr').all();
    console.log(l1.length);
    // to get all the data in the table including the headers
    let alldata:string[]=await page.locator('#table02 tr').allInnerTexts();
    for(let e of alldata){  
        console.log(e);
    }
    // to get all the data in the table excluding the headers
    let all:string[]=await page.locator('#table02 tr td').allInnerTexts();
    for(let e of all){  
        console.log(e);
    }

    // // to get the number of columns in the table
    // let c1:Locator[]=await page.locator('#table02 tr td').all();
    // console.log(c1.length);

});

test('webtable all checkbox click', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');
  // to check all the checkboxes
  const checkBoxes = await page.locator('table tr td').getByRole('checkbox').all();
  for (const checkbox of checkBoxes) {
    await checkbox.check();
    await page.waitForTimeout(500);
  }
  // to uncheck all the checkboxes
const uncheckBoxes = await page.locator('table tr td').getByRole('checkbox').all();
  for (const checkbox of uncheckBoxes) {
    await checkbox.uncheck();
    await page.waitForTimeout(500);
  }
});
