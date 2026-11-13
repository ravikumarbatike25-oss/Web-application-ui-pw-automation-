import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://localhost:3000', headless: false },
  webServer: { command: 'node server.js', url: 'http://localhost:3000', reuseExistingServer: true }
});
