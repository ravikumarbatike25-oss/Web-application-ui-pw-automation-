import { test } from "@playwright/test";

test('Select dropdown by label, value, index', async({page})=>{
    await page.goto('https://orangehrm.com/contact-sales');
    let initialvalue= await page.getByRole('combobox',{name: 'Country'}).selectOption({index:0});
    console.log(initialvalue);
    await page.getByRole('combobox',{name: 'Country'}).selectOption({label:'United States'});//select the option by label
    await page.waitForTimeout(3000);
    await page.getByRole('combobox',{name: 'Country'}).selectOption({value:'India'});//select the option by value
    await page.waitForTimeout(3000);
    await page.getByRole('combobox',{name: 'Country'}).selectOption({index:2});//select the option by index
    await page.waitForTimeout(3000);
    await page.getByRole('combobox',{name: 'Country'}).selectOption({index:20});//get the text of the selected option
    let finalvalue= await page.getByRole('combobox',{name: 'Country'}).inputValue();
    console.log(finalvalue);
    await page.waitForTimeout(3000);
});

test('multi select drop down value test', async ({ page }) => {
    await page.goto('https://selenium08.blogspot.com/2019/11/dropdown.html');
    await page.locator('[name = "Month"]').selectOption(["January","May","November"]);
    //await page.pause();
  
  });
  