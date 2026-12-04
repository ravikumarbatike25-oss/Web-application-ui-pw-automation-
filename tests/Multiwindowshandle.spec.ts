import test, {expect, type Locator, type Page } from "@playwright/test";

test('Two windows handle', async ({browser})=> {
     
    let context = await browser.newContext(); //New context is created for the new window
    let page =await context.newPage(); //New page is created for the new window (parent window)
     await page.goto("https://orangehrm.com/");

   let [childpage] = await Promise.all([context.waitForEvent('page'), //lestener is created for page event 
        page.getByRole('link',{name:'About Us'}).click()])

     await childpage.bringToFront(); //bringing the child page to front to perform actions on it
     await childpage.waitForLoadState(); //waiting for the child page to load
     let title = await childpage.title();
     let url = childpage.url();
     console.log('child window title is :',title);
     console.log('child window url is :', url);
     await childpage.close();

     await page.bringToFront();
     console.log('parent window title is',await page.title());
     console.log('parent window url is', page.url());
     await page.close();
});

//another way to handle two windows using waitForEvent

test('Handle multiple windows', async ({ page }) => {
    await page.goto('https://example.com');
    const newPagePromise = page.context().waitForEvent('page');
    await page.getByRole('button', {
        name: 'Open Google'
    }).click();
    const newPage = await newPagePromise;
    await newPage.waitForLoadState();
    console.log(await newPage.title());
    await expect(newPage).toHaveURL(/google/);

});

test('Multi windows handle', async ({browser})=> {
     
    let context = await browser.newContext(); //New context is created for the new window
    let page =await context.newPage(); //New page is created for the new window (parent window)
     await page.goto("https://orangehrm.com/");

     //Creating all the pages locators and storing in an array of type Locator 
     let links: Locator[] = [page.getByRole('link', {name: 'About Us'}),
        page.getByRole('link', {name: 'Contact Us'}),
        page.getByRole('link', {name: 'Become a Partner'}),
         page.getByRole('link', {name: 'Press Releases'})
     ] 
     //Creating an array of type Page to store the child windows
     // let childwindowpages : Page[] = [];
      //Looping through the links array and clicking on each link to open a new child window
      for(let l2 of links){
        let [childwindow] = await Promise.all([context.waitForEvent('page'), l2.click()])
        //Pushing the child window to the childwindowpages array
        //childwindowpages.push(childwindow);
        await childwindow.waitForLoadState();
        await childwindow.bringToFront();
        console.log('child window title is',await childwindow.title());
        console.log('child window url is', childwindow.url());
        await childwindow.close()
      };
      console.log('child window title is', context.pages().length);
    //Looping through the childwindowpages array and bringing the child window to front and closing it
    // for(let i=0; i<childwindowpages.length; i++){
    //     let child = childwindowpages[i];
    //     await child.bringToFront();
    //     console.log('child window title is',await child.title());
    //     console.log('child window url is', child.url());
    //     await child.close();
    // }

    await page.bringToFront();
    console.log('parent window title is',await page.title());
    console.log('parent window url is', page.url());
    await page.close();
});
