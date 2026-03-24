import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  
  // Increase global test timeout to 3 minutes
  timeout: 180000, // 180 seconds = 3 minutes
  retries: 0,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report' }]],
  
  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on-first-retry',
  },
  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
