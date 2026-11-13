import { test } from '@playwright/test';

test('webtable pagination test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while(true){
       let nameisvisible = await page.getByRole('cell', { name : 'peyton_cole'}).isVisible();
if(nameisvisible){
        await page.locator('#tableBody tr').filter({hasText :'peyton_cole'}).locator('input[type="checkbox"]').check();
        await page.pause();
        break;
}
else{
    let next=  page.getByRole('button', { name : '›'});
    await page.waitForTimeout(2000);
    await next.click();
    let IsDis =await next.isDisabled();
    if(IsDis){
        console.log('No more pages');
        break;
    }

 }
    }
    await page.pause();
}); 

//selecting on same checkbox if element available in each page
test('webtable pagination with multiple selection test', async ({ page }) => {

    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    await page.waitForTimeout(3000);
    while (true) {
        let allUserChecks = await page.locator('table#dataTable tr').filter({ hasText: 'john_doe' })
        .locator('input[type="checkbox"]').all();

        if (allUserChecks.length > 0) {
            for (let e of allUserChecks) {
                await e.check();
            }
        }
        // go to next page: pagination logic
        let nextEle = page.getByRole('button', { name: '❯' });
        let isDisabled = await nextEle.isDisabled(); // true
        if (isDisabled) {
            // pagination is over...
            console.log('pagination is over..');
            break;
            
        }
        await page.waitForTimeout(6000);
        await nextEle.click(); // 3rd page
    }
    await page.pause();
}); 