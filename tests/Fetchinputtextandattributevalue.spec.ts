import test from "@playwright/test";

test('Fetch input text and attribute value', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register", {waitUntil: 'load'});
    await page.getByRole('textbox', {name: 'First Name'}).pressSequentially('Ravikumar', {delay: 300});
    let text= await page.getByRole('textbox', {name: 'First Name'}).inputValue();
    console.log(text);

    let att =await page.getByRole('textbox', {name: 'E-Mail'}).getAttribute('class');
    console.log(att);
    let href = await page.getByRole('link', {name: 'Downloads'}).getAttribute('href');
    console.log(href);
    
});