import { expect, test} from '@playwright/test';
import fs from 'fs';

test('file download test', async ({ page }) => {
test.setTimeout(60000);
await page.goto('https://the-internet.herokuapp.com/download', {timeout: 60000});

let [download] = await Promise.all([page.waitForEvent('download'),
    page.getByRole('link', {name: 'Images.txt'}).click()])

 expect(await download.failure()).toBeNull(); // check if the download failed
 console.log('file name is ', download.suggestedFilename()); // print the file name
 let filepath ='.downloads/' + download.suggestedFilename(); // save the file to the downloads folder
 await download.saveAs(filepath); // save the file to the downloads folder

 expect(fs.existsSync(filepath)).toBeTruthy(); // check if the file is exists or not
 console.log('file existing ', fs.existsSync(filepath)); // print the file is exists or not

 fs.statSync(filepath).size;// get the file size
 console.log('file size is ', fs.statSync(filepath).size); // print the file size
});