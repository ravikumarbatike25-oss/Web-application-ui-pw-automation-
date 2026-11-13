import { test, expect } from '@playwright/test';

test('expect assertions test', async ({ page }) => {

  // Open Register Account page
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

  // URL Assertion
  //hard assertion will fail the test if the assertion is not met.
  expect(page.url()).toContain('account/register');

  // Heading Assertions
  let header = page.getByRole('heading', {name: 'Register Account'});

  await expect(header).toBeVisible();
  //soft assertion will not fail the test if the assertion is not met.
  await expect.soft(header).toHaveText('Register Account111');

  // Count Assertion
  await expect.soft(page.locator('aside#column-right a')).toHaveCount(12); //soft assertion will not fail the test if the assertion is not met.

  // Input Field Assertion
  await page.locator('#input-firstname').fill('Naveen Automation');

  await expect(page.locator('#input-firstname')).toHaveValue('Naveen Automation');

  // Navigate to Data Test ID Page
  await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html' );

  // Dropdown Option Count Assertion
  //hard assertion will fail the test if the assertion is not met.
  await expect(page.getByTestId('country-select').locator('option')).toHaveCount(5);

  // Select Dropdown Value
  await page.getByTestId('country-select').selectOption('India');

  // Verify Selected Value
  await expect(page.getByTestId('country-select')).toHaveValue('in');
});

test('expect assertions for element state test', async ({ page }) => {

  await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');

  await expect(page.locator('#register-btn')).toBeDisabled({ timeout: 10000 });

  await expect(page.locator('#firstname')).toBeEmpty();
  await expect(page.locator('#email')).toBeEmpty();

  await expect(page.locator('#phone')).toBeEditable();
  await expect(page.locator('#firstname')).toBeEditable();
  await expect(page.locator('#email')).toBeEditable();

  await expect(page.locator('#username')).not.toBeEditable();

  await page.locator('#agree').check();
  await expect(page.locator('#agree')).toBeChecked();
  await expect(page.getByRole('button',{ name: 'Create Account'})).toBeEnabled();

});
  