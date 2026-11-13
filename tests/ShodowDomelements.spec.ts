import { test, expect } from '@playwright/test';

test('Shadow DOM Element test', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html');
  //open shadow DOM
 //Auto -piercing will help to click on the element inside the shadow DOM
 //Auto -piercing work internally by playwright to click on the element inside the shadow DOM
 //With xpath Auto-piercing will not work because xpath is not supported by shadow DOM
  await page.locator('#shadow-btn').click();
  // Form inside open shadow DOM
  await page.locator('#username').fill('Naveen Automation Labs');
  await page.getByRole('button', { name: 'Submit' }).click();
  // Nested (Level 2) Shadow DOM
  await page.locator('#inner-input').fill('I love PW');

  // Playwrite not support Closed Shadow DOM 
//   await page.locator('#closed-input').fill('hey its closed');
//   await page.pause();
});