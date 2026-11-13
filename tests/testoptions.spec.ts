import test, { expect } from "@playwright/test";

test('title test', async ({ }) => {
    console.log('title test');
  });

test.skip('url test', async ({ }) => {
    console.log('url test');
  });

test('login test', async ({ }) => {
    console.log('payment test');
  });

test('payment test', async ({ }) => {
    console.log('payment test');
  });

test('logout test', async ({ }) => {
    expect(1).toBe(2);
  });
