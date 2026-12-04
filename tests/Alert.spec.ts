import test from "@playwright/test"

test('Alert handling', async ({page})=>{
page.on('dialog', async (popup)=>{ //creating the listener for dialog 
    if(popup.type() === 'alert'){ //To handle the alert
        console.log(popup.message()); //To print the message of the alert
        await popup.accept();
    }
});

page.on('dialog', async(popup)=>{
    if(popup.type() === 'confirm'){ //To handle the confirm
        console.log(popup.message()); //To print the message of the confirm
        await popup.accept();
    }
});
page.on('dialog', async(popup)=>{
    if(popup.type() === 'prompt'){ //To handle the prompt
        console.log(popup.message()); //To print the message of the prompt
        await popup.accept('Hello Ravi');

    }
});
await page.waitForTimeout(6000);
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
 await page.getByRole('button', {name:'Click for JS Alert'}).click();  //To click the button for alert
 await page.waitForTimeout(4000);
 //if we use 'once' to listerner its will execute only once, this will not execute again
 //if we use 'on' to listerner its will execute again and again, so we use 'once' to execute only once
 await page.getByRole('button', {name:'Click for JS Alert'}).click(); 
 await page.getByRole('button', {name:'Click for JS Confirm'}).click(); //To click the button for confirm
 await page.waitForTimeout(8000);
 await page.getByRole('button', {name:'Click for JS Prompt'}).click(); //To click the button for prompt
 await page.waitForTimeout(4000);
});
