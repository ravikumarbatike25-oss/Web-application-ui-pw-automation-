import test from "@playwright/test";

test('Highlight Element', async({page})=>{
    page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByRole('textbox', {name:'First Name'}).pressSequentially('Ravikumar', {delay: 500});
    await page.getByRole('textbox',{name: 'Last Name'}).pressSequentially('kavya', {delay: 200});
    await page.getByRole('textbox',{name: 'E-Mail'}).highlight();
    await page.pause();
});