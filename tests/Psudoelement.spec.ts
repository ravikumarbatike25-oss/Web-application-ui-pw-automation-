import test from "@playwright/test";

test('Psudoelement interaction', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register", {waitUntil: 'load'});

    let content =await page.evaluate(()=>{ 
        return window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!, '::before').getPropertyValue('content');
    });
    console.log(content);

    let colour =await page.evaluate(()=>{
        return window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!, '::before').getPropertyValue('color');
    });
    console.log(colour);

});
  
