import test from "@playwright/test";

test('webtable pagination with nextdate selection test', async ({ page }) => {
    await page.goto('http://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');
    await page.locator('[id="datepicker"]').click();

    let Month = await page.locator('span.ui-datepicker-month').innerText();  //current month
    let Year =await page.locator('span.ui-datepicker-year').innerText();  //current year
     let CurrentMonthAndYear = `${Month?.trim()} ${Year?.trim().trim()}`;  //current month and year
     //console.log(CurrentMonthAndYear); //print current month and year

     let expectedMonthAndYear = 'November 2027';  //expected month and year

     while (true) {
        if (CurrentMonthAndYear === expectedMonthAndYear) {
            await page.getByRole('link', { name: '19', exact: true }).click();
            break;
        }
        else {
            await page.locator('[title="Next"]').click();
            await page.waitForTimeout(1000);
            Month = await page.locator('span.ui-datepicker-month').innerText();  //current month
            Year =await page.locator('span.ui-datepicker-year').innerText();  //current year
            CurrentMonthAndYear = `${Month?.trim()} ${Year?.trim()}`;  //current month and year
          // console.log(CurrentMonthAndYear); //print current month and year
        }
    }
     
});

test('webtable pagination with previousdate selection test', async ({ page }) => {
    await page.goto('http://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');
    await page.locator('[id="datepicker"]').click();

    let Month = await page.locator('span.ui-datepicker-month').innerText();  //current month
    let Year =await page.locator('span.ui-datepicker-year').innerText();  //current year
     let CurrentMonthAndYear = `${Month?.trim()} ${Year?.trim().trim()}`;  //current month and year
     //console.log(CurrentMonthAndYear); //print current month and year

     let expectedMonthAndYear = 'November 2025';  //expected month and year

     while (true) {
        if (CurrentMonthAndYear === expectedMonthAndYear) {
           await page.getByRole('link', { name: '12', exact: true }).click();
            break;
        }
        else {
            await page.locator('[title="Prev"]').click();
            await page.waitForTimeout(500);
            Month = await page.locator('span.ui-datepicker-month').innerText();  //current month
            Year =await page.locator('span.ui-datepicker-year').innerText();  //current year
            CurrentMonthAndYear = `${Month?.trim()} ${Year?.trim()}`;  //current month and year
          // console.log(CurrentMonthAndYear); //print current month and year
        }
    }
    
});