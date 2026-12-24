# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment2.spec.js >> mouse hover handling
- Location: tests\Assignment2.spec.js:33:6

# Error details

```
Error: locator.hover: Test ended.
Call log:
  - waiting for locator('//li[@text()=\'Ticket Booking\']')

```

# Test source

```ts
  1  |        const {test, expect} = require('@playwright/test');
  2  | 
  3  |        test("launch amazon and handle text field", async ({page}) => 
  4  |        {
  5  |  await page.goto("https://www.amazon.in/");
  6  | await page.locator("//input[@id='twotabsearchtextbox']").type("puma"); 
  7  | const suggestion = await page.locator("//div[@id='sac-autocomplete-results-container']");
  8  | //await suggestion.locator("//div[@id='sac-suggestion-row-2']");
  9  | const count = await suggestion.count();
  10 | console.log("suggestions count is:"  +count);
  11 | 
  12 | 
  13 |        });
  14 | 
  15 | //
  16 | test("handling basic authentication http credentials", async ({browser}) =>  {
  17 | 
  18 |        const context = await browser.newContext({
  19 |               httpCredentials: {
  20 |                      username: "admin",
  21 |                      password: "admin"
  22 |               }
  23 |        });
  24 | 
  25 |        const page = await context.newPage();
  26 |        await page.goto("https://the-internet.herokuapp.com/basic_auth");
  27 |        await page.waitForTimeout(3000);
  28 | });
  29 | 
  30 | 
  31 | 
  32 | //
  33 | test.only("mouse hover handling", async ({page}) => {
  34 | 
  35 |        await page.goto("https://paytm.com/");
> 36 |        await page.locator("//li[@text()='Ticket Booking']").hover();
     |                                                             ^ Error: locator.hover: Test ended.
  37 |        await page.waitForTimeout(4000);
  38 | 
  39 | });
```