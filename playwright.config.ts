import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

const vercelBypassSecret = process.env.VERCEL_BYPASS_SECRET ?? '';

export default defineConfig({
  testDir: './tests',
  timeout: 120000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: 'html',
  use: {
    headless: false,
    baseURL: 'https://53stations-git-staging-imaginary-space.vercel.app',
    viewport: { width: 1280, height: 720 },
    actionTimeout: 60000,
    navigationTimeout: 75000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    extraHTTPHeaders: vercelBypassSecret
      ? { 'x-vercel-protection-bypass': vercelBypassSecret }
      : {},
  },
  projects: [
    // Auth setup runs first — saves Vercel session
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
      use: { headless: false },
    },
    // All login tests depend on the saved Vercel session
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/vercel.json',
      },
      dependencies: ['setup'],
    },
  ],
});
