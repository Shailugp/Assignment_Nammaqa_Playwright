# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment2.spec.js >> handling tables
- Location: tests\Assignment2.spec.js:101:6

# Error details

```
Test timeout of 80000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 80000ms exceeded.
Call log:
  - waiting for locator('//table/tbody/tr/td').nth(21)

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: /
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e13] [cursor=pointer]: Elements
        - list [ref=e25]:
          - listitem [ref=e26] [cursor=pointer]:
            - link "Text Box" [ref=e27]:
              - /url: /text-box
          - listitem [ref=e30] [cursor=pointer]:
            - link "Check Box" [ref=e31]:
              - /url: /checkbox
          - listitem [ref=e34] [cursor=pointer]:
            - link "Radio Button" [ref=e35]:
              - /url: /radio-button
          - listitem [ref=e38] [cursor=pointer]:
            - link "Web Tables" [ref=e39]:
              - /url: ""
          - listitem [ref=e42] [cursor=pointer]:
            - link "Buttons" [ref=e43]:
              - /url: /buttons
          - listitem [ref=e46] [cursor=pointer]:
            - link "Links" [ref=e47]:
              - /url: /links
          - listitem [ref=e50] [cursor=pointer]:
            - link "Broken Links - Images" [ref=e51]:
              - /url: /broken
          - listitem [ref=e54] [cursor=pointer]:
            - link "Upload and Download" [ref=e55]:
              - /url: /upload-download
          - listitem [ref=e58] [cursor=pointer]:
            - link "Dynamic Properties" [ref=e59]:
              - /url: /dynamic-properties
      - generic [ref=e62]: Forms
      - generic [ref=e75]: Alerts, Frame & Windows
      - generic [ref=e87]: Widgets
      - generic [ref=e100]: Interactions
      - generic [ref=e112]: Book Store Application
    - generic [ref=e125]:
      - heading "Web Tables" [level=1] [ref=e128]
      - generic [ref=e129]:
        - generic [ref=e130]:
          - button "Add" [ref=e132] [cursor=pointer]
          - generic [ref=e134]:
            - textbox "Type to search" [ref=e135]
            - button [ref=e136] [cursor=pointer]
        - table [ref=e139]:
          - rowgroup [ref=e140]:
            - row [ref=e141]:
              - columnheader "First Name" [ref=e142]
              - columnheader "Last Name" [ref=e143]
              - columnheader "Age" [ref=e144]
              - columnheader "Email" [ref=e145]
              - columnheader "Salary" [ref=e146]
              - columnheader "Department" [ref=e147]
              - columnheader "Action" [ref=e148]
          - rowgroup [ref=e149]:
            - row [ref=e150]:
              - cell "Cierra" [ref=e151]
              - cell "Vega" [ref=e152]
              - cell "39" [ref=e153]
              - cell "cierra@example.com" [ref=e154]
              - cell "10000" [ref=e155]
              - cell "Insurance" [ref=e156]
              - cell [ref=e157]:
                - generic [ref=e158]:
                  - generic "Edit" [ref=e159] [cursor=pointer]
                  - generic "Delete" [ref=e162] [cursor=pointer]
            - row [ref=e165]:
              - cell "Alden" [ref=e166]
              - cell "Cantrell" [ref=e167]
              - cell "45" [ref=e168]
              - cell "alden@example.com" [ref=e169]
              - cell "12000" [ref=e170]
              - cell "Compliance" [ref=e171]
              - cell [ref=e172]:
                - generic [ref=e173]:
                  - generic "Edit" [ref=e174] [cursor=pointer]
                  - generic "Delete" [ref=e177] [cursor=pointer]
            - row [ref=e180]:
              - cell "Kierra" [ref=e181]
              - cell "Gentry" [ref=e182]
              - cell "29" [ref=e183]
              - cell "kierra@example.com" [ref=e184]
              - cell "2000" [ref=e185]
              - cell "Legal" [ref=e186]
              - cell [ref=e187]:
                - generic [ref=e188]:
                  - generic "Edit" [ref=e189] [cursor=pointer]
                  - generic "Delete" [ref=e192] [cursor=pointer]
        - generic [ref=e196]:
          - group [ref=e198]:
            - button "First" [disabled]
            - button "Previous" [disabled]
            - button "Next" [disabled]
            - button "Last" [disabled]
          - generic [ref=e199]:
            - text: Page
            - strong [ref=e200]: 1 of 1
          - combobox [ref=e202]:
            - option "Show 10" [selected]
            - option "Show 20"
            - option "Show 30"
            - option "Show 40"
            - option "Show 50"
  - contentinfo [ref=e209]:
    - generic [ref=e210]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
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
  56  | test("file upload", async ({page}) =>  {
  57  |        await page.goto("https://the-internet.herokuapp.com/upload");
  58  |        await page.locator("//input[@id='file-upload']").setInputFiles("C:/Users/shail/Downloads/Claude questions.docx");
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
  99  | // handling tables  https://demoqa.com/webtables
  100 | 
  101 | test.only("handling tables", async ({page}) => {
  102 |        await page.goto("https://demoqa.com/webtables");
  103 |       let rows =  await page.locator("//table/tbody/tr/td");
  104 |       console.log("total num of rows:" +rows );
  105 | 
  106 |       const Rowcount = await rows.count();
  107 |       for(let i=0; i<=Rowcount; i++) {
> 108 |        let rowTxt = await rows.nth(i).textContent();
      |                                       ^ Error: locator.textContent: Test timeout of 80000ms exceeded.
  109 |        console.log(rowTxt);
  110 |       }
  111 | })
  112 | 
```