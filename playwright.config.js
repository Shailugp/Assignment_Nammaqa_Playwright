// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'node:cluster';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './Tests',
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

