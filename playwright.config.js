// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'node:cluster';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
   testDir: './Tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
 //retries: process.env.CI ? 2 : 0,
 retries:1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  timeout: 80*1000,
  expect: {
    timeout: 80*1000,
  },
 reporter: [['html'],['line'],['allure-playwright']],
  
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    VIDEO: 'on',
    trace: 'on'   //detailed report to debug
  
  },

});
// Use ESM default export; do not overwrite with CommonJS exports

