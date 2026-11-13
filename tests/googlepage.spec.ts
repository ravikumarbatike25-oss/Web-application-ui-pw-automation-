import { test } from '@playwright/test';


test('google page', async ({page})=>{
    await page.goto('https://www.google.com');
    let title:string =await page.title();
    console.log(title);
    let url:string=page.url();
    console.log(url);
    //await page.pause();
  });

