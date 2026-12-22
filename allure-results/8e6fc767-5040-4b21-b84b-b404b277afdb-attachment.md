# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment2.spec.js >> handling basic authentication html credentials
- Location: tests\Assignment2.spec.js:16:6

# Error details

```
Error: page.goto: net::ERR_INVALID_AUTH_CREDENTIALS at https://the-internet.herokuapp.com/basic_auth
Call log:
  - navigating to "https://the-internet.herokuapp.com/basic_auth", waiting until "load"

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
  16 | test.only("handling basic authentication html credentials", async ({browser}) =>  {
  17 | 
  18 |        const context = await browser.newContext({
  19 |               htmlCredentials: {
  20 |                      username: "admin",
  21 |                      password: "admin"
  22 |               }
  23 |        });
  24 |         //since to have the new window dialogue which we cannot do inspect element on page 
  25 | 
  26 |        const page = await context.newPage();
> 27 |        await page.goto("https://the-internet.herokuapp.com/basic_auth");
     |                   ^ Error: page.goto: net::ERR_INVALID_AUTH_CREDENTIALS at https://the-internet.herokuapp.com/basic_auth
  28 | 
  29 | 
  30 | 
  31 | 
  32 | });
```