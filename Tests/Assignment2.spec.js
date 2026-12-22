       const {test, expect} = require('@playwright/test');

       test("launch amazon and handle text field", async ({page}) => 
       {
 await page.goto("https://www.amazon.in/");
await page.locator("//input[@id='twotabsearchtextbox']").type("puma"); 
const suggestion = await page.locator("//div[@id='sac-autocomplete-results-container']");
//await suggestion.locator("//div[@id='sac-suggestion-row-2']");
const count = await suggestion.count();
console.log("suggestions count is:"  +count);


       });

//
test.only("handling basic authentication http credentials", async ({browser}) =>  {

       const context = await browser.newContext({
              httpCredentials: {
                     username: "admin",
                     password: "admin"
              }
       });

       const page = await context.newPage();
       await page.goto("https://the-internet.herokuapp.com/basic_auth");
       await page.waitForTimeout(3000);




});