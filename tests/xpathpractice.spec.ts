import test from "@playwright/test";

test('Registration page', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    //css 
    await page.locator('h1:has-text("Register")').isVisible();
    //xpath
    await page.locator("//input[@id='input-firstname']").pressSequentially('Ravikumar' , {delay: 300});
    await page.locator("//input[@id='input-lastname']").fill('kavya');
    await page.locator('//input[@id="input-email" and @type="email"]').pressSequentially('ravikumar@gmail.com' , {delay: 300});

    //if text only avaialable on DOM
    let header = await page.locator("//h1[text()='Register Account']").innerText();
    console.log(header);
    page.locator('#input-telephone').fill('9876543210');
    await page.waitForTimeout(3000);
    //xpath contains 
    let text=await page.locator("//legend[contains(text(),'Your Password')]").textContent();
    console.log(text);
    //CSS selector with id
    await page.locator('#input-password').pressSequentially('Password@123' , {delay: 300});
    //CSS selector with class
    await page.locator('.btn-primary').click();
    //CSS selector with attribute
    await page.locator('input[type="checkbox"]').click();
    //CSS selector with attribute and value
    await page.locator('input[type="radio"][value="0"]').isChecked();
});


