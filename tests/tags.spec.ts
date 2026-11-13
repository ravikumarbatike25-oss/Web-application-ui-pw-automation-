import { test, } from '@playwright/test';


//sanity, regression, smoke, login, payment, logout
test('title test @sanity @regression', async ({ }) => {
  console.log('title test');
});

test('url test @regression', async ({ }) => {
  console.log('url test');
});

test('login test @regression', async ({ }) => {
  console.log('login test');
});

test('payment test @sanity', async ({ }) => {
  console.log('payment test');
});

test('payment test',{tag: ['@home']} , async ({ }) => {
    console.log('payment test1');
  });

// Annotations: Some extra information I want to add
test('cart page test', { tag: ['@smoke', '@regression'],
    annotation: [
      {
        type: 'issue',
        description: 'https://jira.abc.com/BUG-123'},
      {
        type: 'flaky',
        description: 'this test is getting failed 4 out of 10 times...'},
    ],
  },
    async ({}) => {
      console.log('cart page test with bug 123');
    });