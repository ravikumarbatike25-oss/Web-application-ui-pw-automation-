import test from "@playwright/test";

test('Registration page', async({page})=>{
    page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByRole('textbox', {name:'First Name'}).fill('Ravikumar');
    await page.getByRole('textbox',{name: 'Last Name'}).fill('kavya');
    await page.getByRole('textbox',{name: 'E-Mail'}).fill('ravikumar@gmail.com')
    await page.getByRole('radio', {name: 'No'}).click();
    //await page.getByRole('radio', {name: 'Yes'}).click();
    await page.pause();
    //await page.waitForTimeout(5000);
    //await page.locator('[name="agree"]').click();
    await page.getByRole('button',{name: 'Continue'}).click();
    
})