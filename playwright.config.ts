import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  
  testMatch: '**/*.spec.ts',

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  timeout: ENV.TIMEOUT,

  expect: {
    timeout: 10000
  },

  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never'
      }
    ]
  ],

  use: {
    baseURL: ENV.BASE_URL,

    headless: true,

    viewport: {
      width: 1366,
      height: 768
    },

    actionTimeout: 10000,

    navigationTimeout: 15000,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome']
      }
    }
  ]
});