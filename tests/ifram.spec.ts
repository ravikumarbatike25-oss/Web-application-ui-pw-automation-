import { test, Page, chromium, Browser, FrameLocator, Frame } from '@playwright/test';


//iframe element test
test('Iframe element test', async ({ page }) => {
  await page.goto('https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/');
  await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
  //iframe element test

  //let frameLocator: FrameLocator = page.frameLocator('#frame-one748593425');
  await page.frameLocator('#frame-one748593425').getByRole('textbox', { name: 'Location' }).fill('Bangalore');
  //await frameLocator.getByRole('textbox', { name: 'Location' }).fill('Bangalore');
  await page.frameLocator('#frame-one748593425').locator('#RESULT_TextField-1').fill('My Title');
  await page.frameLocator('#frame-one748593425').locator('#RESULT_TextArea-5').fill('rk1234567890');
  //await frameLocator.locator('#RESULT_TextArea-5').fill('rk1234567890');
  //to come out of frame
  let title = await page.locator('.details__form-preview-title').innerText();
  console.log(title);
});

///frame . fram in sode the another frame
test('frame test', async ({ page }) => {
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');
    let header = await page.frameLocator('[name="main"]').getByRole('heading', { level: 2 }).innerText();
    console.log(header);
    let footer = await page.frameLocator('[name="bot"]').getByRole('heading', { level: 2 }) .innerText();
    console.log(footer);
    //Interview question
    //to get the number of frames
     let nofframs: Frame[] =page.frames();
     let len =nofframs.length;
     console.log(len);
     for (let fr of nofframs){
        let name = fr.name();
        let url = fr.url();
        console.log(name, url);

     }
});

//nested frame : frame in side the another frame
test('nested frames test', async ({ page }) => {
    await page.goto('https://www.dezlearn.com/nested-iframes-example/');
    //await page.frameLocator('#parent_iframe').frameLocator('#iframe1').getByRole('button', { name: 'Click Here' }).click();
    //instead of above code of line we can use the following code of line
     let parentFrame =page.frameLocator('#parent_iframe');
     let childFrame =parentFrame.frameLocator('#iframe1');
     await childFrame.getByRole('button', { name: 'Click Here' }).click();
     let text = await childFrame.locator('#processing').innerText();
     console.log(text);
     await parentFrame.getByRole('button', { name: 'Click Here' }).click();
     let text1 = await parentFrame.locator('#processing').innerText();
     console.log(text1);
  });
