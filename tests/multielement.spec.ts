import test, { type Locator } from "@playwright/test";

//Links
 test('Fetch input text and attribute value', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register", {waitUntil: 'load'});
   let links: Locator[] =await page.locator('a').all();
    //let linkscount = await page.locator('a').count();  //Directly we caan use instead of all() and length
   // console.log(linkscount);
    let l1 = links.length;
    console.log(l1);
    for (let e of links){
            let texts = await e.innerText();
            let href = await e.getAttribute('href');
            console.log(texts, " - ",  href);
        }
    });

    test('FlipcartFetch input text and attribute value', async({page})=>{
        await page.goto("https://www.flipkart.com/", {waitUntil: 'load'});
        await page.getByRole('button',{name: '✕'}).click();
        let links: Locator[] =await page.locator('a').all();
        let l1 = links.length;
        console.log(l1);
        await page.pause();
        for (let e of links){
                let texts = await e.textContent();
                let href = await e.getAttribute('href');
                console.log(texts, " - ",  href);
            }
        });

    //Images
        test('FlipcartFetch images', async({page})=>{
            await page.goto("https://www.flipkart.com/", {waitUntil: 'load'});
            await page.getByRole('button',{name: '✕'}).click();
            let images: Locator[] =await page.locator('img').all();
            let l1 = images.length;
            console.log(l1);
            for (let e of images){
                    let src = await e.getAttribute('src');
                    let alt = await e.getAttribute('alt');
                    console.log(src, " - ", alt);
                }
            });


            test('click on forgotten password', async({page})=>{
                await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register", {waitUntil: 'load'});
                let links: Locator[] =await page.locator('//a[@class="list-group-item"]').all();
                console.log(links); //this will print the links in the console
                let l1 = links.length; //this will print the length of the links in the console
                console.log(l1);
                //await page.pause();
                for (let e of links){  //this will iterate through the links
                        await e.highlight();
                        let text = (await e.innerText()).trim();
                        //this will get the text of the link
                        console.log(text); //this will print the text of the link in the console
                        await page.waitForTimeout(2000); //this will wait for 3 seconds
                        if(text === "Returns"){ //this will check if the text of the link is "Forgotten Password"
                         await e.click(); //this will click on the link
                         break;
                        }
                    }
                    
                });
