const {test, expect} = require('playwright/test');

test("Handling of dropdown", async ({page}) =>
    {
       await page.goto("https://www.saucedemo.com");
       await page.waitForTimeout(2000);
       await page.locator("//input[@id='user-name']").fill("standard_user");
       await page.waitForTimeout(2000);
       await page.keyboard.press("Tab");
       await page.waitForTimeout(2000);
       await page.keyboard.type("secret_sauce");
       await page.waitForTimeout(2000);
       //await page.keyboard.press("Backspace");
       await page.keyboard.press("Enter");
       await page.waitForTimeout(2000);
  });
       test.only("Autosuggestive dropdown", async ({page}) => {
        await page.goto("https://www.wikipedia.org/");
        await page.locator("//input[@id='searchInput']").type("playwright");
        await page.waitForTimeout(2000);
       const suggestions = await page.locator("//div[@class='suggestions-dropdown']/a");
       const count = await suggestions.count();
        console.log(count);
        const expectedText = ""
        for(let i=0; i<count; i++);
        {
          await page.locator()
        }

       });
  


       //ass


