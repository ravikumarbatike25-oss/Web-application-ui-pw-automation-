import { test, expect } from '@playwright/test';

test('two BrowserContexts represent two isolated chat users', async ({ browser }) => {
  const aliceContext = await browser.newContext();
  const bobContext = await browser.newContext();

  const alice = await aliceContext.newPage();
  const bob = await bobContext.newPage();

  await alice.goto('/');
  await bob.goto('/');

  await alice.getByRole('button', { name: 'Login as Alice' }).click();
  await bob.getByRole('button', { name: 'Login as Bob' }).click();

  await expect(alice.locator('#currentUser')).toHaveText('Logged in as Alice');
  await expect(bob.locator('#currentUser')).toHaveText('Logged in as Bob');

  await alice.locator('#messageInput').fill('Hello Bob!');
  await alice.getByRole('button', { name: 'Send' }).click();

  await expect(bob.locator('#messages')).toContainText('Hello Bob!');

  // The contexts do not share localStorage.
  expect(await alice.evaluate(() => localStorage.getItem('chatUser'))).toBe('Alice');
  expect(await bob.evaluate(() => localStorage.getItem('chatUser'))).toBe('Bob');

  await aliceContext.close();
  await bobContext.close();
});
