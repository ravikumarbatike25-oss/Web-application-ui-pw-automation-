import test from "@playwright/test";


//single and Multiple file upload with 'type=file ' in DOM
test('single file upload test', async ({ page }) => {
    // it should have type="file" attribute
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#single-file')
    .setInputFiles("C:/Users/ravikumar.b/Downloads/JavaScript_notes_by_Ravikumar_formatted.pdf");
     await page.pause();
    //to remove the file after upload
    await page.locator('#single-file').setInputFiles([]);
    await page.pause();
  
  });
  test('Multiple file upload test', async ({ page }) => {
    // it should have type="file" attribute
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#multi-file')
      .setInputFiles(["C:/Users/ravikumar.b/Downloads/JavaScript_notes_by_Ravikumar_formatted.pdf"
        ,"C:/Users/ravikumar.b/Downloads/Jvascript notes by Ravikumar.docx"]);
     await page.pause();
     await page.locator('#multi-file').setInputFiles([]);
     await page.pause();
  });

  //Upload file without 'type=file ' in DOM
  test('Single and Multiple files upload test without type=file in DOM', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');

    let [fileupload] = await Promise.all([page.waitForEvent('filechooser')
        ,page.locator('#custom-upload-btn').click()]);
    await fileupload.setFiles("C:/Users/ravikumar.b/Downloads/JavaScript_notes_by_Ravikumar_formatted.pdf");
    await page.pause();
    //to upload multiple files
    await fileupload.setFiles(["C:/Users/ravikumar.b/Downloads/JavaScript_notes_by_Ravikumar_formatted.pdf",
        "C:/Users/ravikumar.b/Downloads/Jvascript notes by Ravikumar.docx"]);
    await page.pause();
    //to remove the file after upload
    await fileupload.setFiles([]);
    await page.pause();
    });