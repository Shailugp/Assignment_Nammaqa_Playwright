       const {test, expect} = require('@playwright/test');
       require ('dotenv/config');
     const userData = require('../testdata/userData.json');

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
test("handling basic authentication http credentials", async ({browser}) =>  {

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



//
test("mouse hover handling", async ({page}) => {

       await page.goto("https://paytm.com/");
       await page.locator("//li[text()='Ticket Booking']").hover();
       await page.waitForTimeout(4000);

});

test("handling window scroll vertically", async ({page})  => {
       await page.goto("https://paytm.com/");
       await page.evaluate(()=>window.scrollBy(0,400));
       await page.waitForTimeout(3000);
       await page.evaluate(()=>window.scrollBy(0,-300));
       await page.waitForTimeout(3000);
});

// horizontal scroll




//upload files   https://the-internet.herokuapp.com/upload

test("file upload", async ({page}) =>  {
       await page.goto("https://the-internet.herokuapp.com/upload");
       await page.locator("//input[@id='file-upload']").setInputFiles("C:/Users/shail/Downloads/Claude questions.docx");
       await page.locator("//button[@id='file-submit']").click();
       await page.waitForTimeout(3000);
})



//simple alerts box/dialogue box https://the-internet.herokuapp.com/javascript_alerts
test("alert box", async ({page}) => {
       await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

       await page.on('dialog', async dialog => {
              await dialog.accept();
       })
       await page.locator("//button[text()='Click for JS Prompt']").click();
})



//confirm box https://the-internet.herokuapp.com/javascript_alerts
test("confirm box", async ({page}) => {
       await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

      await page.on("dialog", async dialog => {
       await dialog.accept();
      })
      await page.locator("//button[text='Click for JS Confirm']").click();
     
})


//prompt box  https://the-internet.herokuapp.com/javascript_alerts

test("prompt box", async ({page}) => {
       await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
       await page.on("dialog", async dialog =>  {
              await dialog.accept();
       })
await page.locator("//button[text()='Click for JS Prompt']").click();
});

// handling tables  https://demoqa.com/webtables

test("handling tables", async ({page}) => {
       await page.goto("https://demoqa.com/webtables");
      let rows =  await page.locator("//table/tbody/tr/td");
      console.log("total num of rows:" +rows );

      const Rowcount = await rows.count();
      for(let i=0; i<=Rowcount; i++) {
       let rowTxt = await rows.nth(i).textContent();
       console.log(rowTxt);
      }
})
//iframe  https://www.w3schools.com/html/html_iframe.asp

test.only("handle iframes", async ({page}) => {
        await page.goto("https://www.w3schools.com/html/html_iframe.asp");
   const iframe = await page.locator("//iframe[text()=['W3Schools HTML Tutorial']");
   await iframe.locator('.button-text').click();


});


