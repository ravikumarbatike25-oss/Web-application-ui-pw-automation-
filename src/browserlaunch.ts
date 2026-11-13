//IIEF Immediately Invoked Function Expression
//It is a function that is executed immediately after it is defined.
//its not depend on configuration file

import { type Browser, chromium, firefox, type Page, webkit } from "playwright"; 


//IIFE
(async () => {

  //let browser: Browser = await chromium.launch({ channel: "chromium", headless: false });//for chrome browser CFT
 // let browser: Browser = await chromium.launch({ channel: "msedge", headless: false });
 //For Opera
   //let browser: Browser = await chromium.launch({headless: false, executablePath: "C:/Users/ravikumar.b/AppData/Local/Programs/Opera/opera.exe"});
  
   //For Firefox custom binary or nightly build
  //let browser: Browser= await firefox.launch({headless: false});

   //Safari:webkit 
  //let browser: Browser = await webkit.launch({headless: false});

  //its open playwrite bundled chromium browser 
  let browser: Browser = await chromium.launch({headless: false });
  let page: Page = await browser.newPage();
  await page.goto("https://www.amazon.in");
  await page.waitForTimeout(5000);
  let title:string = await page.title();
  console.log(title);
  let url:string = page.url();
  console.log(url);
  await page.waitForTimeout(5000);
  await page.close();
})();

