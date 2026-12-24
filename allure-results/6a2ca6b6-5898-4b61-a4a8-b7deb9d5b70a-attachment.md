# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment2.spec.js >> file upload
- Location: tests\Assignment2.spec.js:56:6

# Error details

```
Error: ENOENT: no such file or directory, stat 'C:\Users\shail\OneDrive\Documents\Namma QA playwright automation\UsersshailDownloadsClaude questions.docx'
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=e5]
  - main [ref=e7]:
    - generic [ref=e8]:
      - heading "File Uploader" [level=3] [ref=e9]
      - paragraph [ref=e10]: Choose a file on your system and then click upload. Or, drag and drop a file into the area below.
      - generic [ref=e11]:
        - button "Choose File" [ref=e12]
        - button "Upload" [ref=e13] [cursor=pointer]
  - contentinfo [ref=e15]:
    - generic [ref=e17]:
      - text: Powered by
      - link "Elemental Selenium" [ref=e18] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=e19] [cursor=pointer]:
        - /url: https://saucelabs.com/
```

# Test source

```ts
  1   |        const {test, expect} = require('@playwright/test');
  2   | 
  3   |        test("launch amazon and handle text field", async ({page}) => 
  4   |        {
  5   |  await page.goto("https://www.amazon.in/");
  6   | await page.locator("//input[@id='twotabsearchtextbox']").type("puma"); 
  7   | const suggestion = await page.locator("//div[@id='sac-autocomplete-results-container']");
  8   | //await suggestion.locator("//div[@id='sac-suggestion-row-2']");
  9   | const count = await suggestion.count();
  10  | console.log("suggestions count is:"  +count);
  11  | 
  12  | 
  13  |        });
  14  | 
  15  | //
  16  | test("handling basic authentication http credentials", async ({browser}) =>  {
  17  | 
  18  |        const context = await browser.newContext({
  19  |               httpCredentials: {
  20  |                      username: "admin",
  21  |                      password: "admin"
  22  |               }
  23  |        });
  24  | 
  25  |        const page = await context.newPage();
  26  |        await page.goto("https://the-internet.herokuapp.com/basic_auth");
  27  |        await page.waitForTimeout(3000);
  28  | });
  29  | 
  30  | 
  31  | 
  32  | //
  33  | test("mouse hover handling", async ({page}) => {
  34  | 
  35  |        await page.goto("https://paytm.com/");
  36  |        await page.locator("//li[text()='Ticket Booking']").hover();
  37  |        await page.waitForTimeout(4000);
  38  | 
  39  | });
  40  | 
  41  | test("handling window scroll vertically", async ({page})  => {
  42  |        await page.goto("https://paytm.com/");
  43  |        await page.evaluate(()=>window.scrollBy(0,400));
  44  |        await page.waitForTimeout(3000);
  45  |        await page.evaluate(()=>window.scrollBy(0,-300));
  46  |        await page.waitForTimeout(3000);
  47  | });
  48  | 
  49  | // horizontal scroll
  50  | 
  51  | 
  52  | 
  53  | 
  54  | //upload files   https://the-internet.herokuapp.com/upload
  55  | 
  56  | test.only("file upload", async ({page}) =>  {
  57  |        await page.goto(" https://the-internet.herokuapp.com/upload");
> 58  |        await page.locator("//input[@id='file-upload']").setInputFiles("C:\Users\shail\Downloads\Claude questions.docx");
      |        ^ Error: ENOENT: no such file or directory, stat 'C:\Users\shail\OneDrive\Documents\Namma QA playwright automation\UsersshailDownloadsClaude questions.docx'
  59  |        await page.locator("//button[@id='file-submit']").click();
  60  |        await page.waitForTimeout(3000);
  61  | })
  62  | 
  63  | 
  64  | 
  65  | //simple alerts box/dialogue box https://the-internet.herokuapp.com/javascript_alerts
  66  | test("alert box", async ({page}) => {
  67  |        await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  68  | 
  69  |        await page.on('dialog', async dialog => {
  70  |               await dialog.accept();
  71  |        })
  72  |        await page.locator("//button[text()='Click for JS Prompt']").click();
  73  | })
  74  | 
  75  | 
  76  | 
  77  | //confirm box https://the-internet.herokuapp.com/javascript_alerts
  78  | test("confirm box", async ({page}) => {
  79  |        await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  80  | 
  81  |       await page.on("dialog", async dialog => {
  82  |        await dialog.accept();
  83  |       })
  84  |       await page.locator("//button[text='Click for JS Confirm']").click();
  85  |      
  86  | })
  87  | 
  88  | 
  89  | //prompt box  https://the-internet.herokuapp.com/javascript_alerts
  90  | 
  91  | test("prompt box", async ({page}) => {
  92  |        await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  93  |        await page.on("dialog", async dialog =>  {
  94  |               await dialog.accept();
  95  |        })
  96  | await page.locator("//button[text()='Click for JS Prompt']").click();
  97  | });
  98  | 
  99  | 
  100 | 
```