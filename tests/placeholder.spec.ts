import test from "@playwright/test";

test('Highlight Element', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByPlaceholder('First Name').fill('Ravikumar');
    await page.getByPlaceholder('Last Name').fill('kavya');
    await page.getByPlaceholder('Password',{exact: true}).fill('123456');
    await page.getByPlaceholder('Password Confirm').fill('123456455');
    await page.pause();
});