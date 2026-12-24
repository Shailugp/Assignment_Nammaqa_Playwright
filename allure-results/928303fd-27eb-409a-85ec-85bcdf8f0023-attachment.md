# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment1.spec.js >> E2E flow of Sauce labs
- Location: tests\Assignment1.spec.js:3:1

# Error details

```
Test timeout of 80000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://www.saucedemo.com/inventory.html"
Received: "https://www.saucedemo.com/"

Call log:
  - Expect "toHaveURL" with timeout 80000ms
    155 × locator resolved to <html lang="en">…</html>
        - unexpected value "https://www.saucedemo.com/"
  - Test timeout of 80000ms exceeded.

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": username
    - textbox "Password": password
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Username and password do not match any user in this service"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | const LoginPage = require('../POM/LoginPage.js');
  3  | test("E2E flow of Sauce labs", async ({page}) => 
  4  | {
  5  |     const  username = "standard_user";
  6  |     const password = "secret_sauce";
  7  |     
  8  | //await page.goto("https://www.saucedemo.com");
  9  | 
  10 | //await page.locator("//input[@id='user-name']").fill("standard_user");
  11 | 
  12 | //await page.locator("//input[@id='password']"). fill("secret_sauce");
  13 | 
  14 | //await page.locator("//input[@id='login-button']").click();
  15 | const loginPage = new LoginPage(page);
  16 | await loginPage.goto();
  17 | await loginPage.validLogIn(username, password);
> 18 | await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
     |                    ^ Error: expect(page).toHaveURL(expected) failed
  19 | 
  20 | 
  21 | await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
  22 | await page.waitForTimeout(2000);
  23 | 
  24 | await page.locator("//a[@class='shopping_cart_link']").click();
  25 | await page.waitForTimeout(2000);
  26 | 
  27 | await expect(page.locator("//div[@class='cart_item']")).toBeVisible();
  28 | 
  29 | await page.locator("//button[@id='checkout']").click();
  30 | await page.waitForTimeout(2000);
  31 | 
  32 | await page.locator("//input[@id='first-name']").fill("Shailashree");
  33 | await page.waitForTimeout(2000);
  34 | 
  35 | await page.locator("//input[@id='last-name']").fill("GP");
  36 | await page.waitForTimeout(2000);
  37 | 
  38 | await page.locator("//input[@id='postal-code']").fill("560032");
  39 | await page.waitForTimeout(2000);
  40 | 
  41 | await page.locator("//input[@id='continue']").click();
  42 | await page.waitForTimeout(2000);
  43 | 
  44 | await page.locator("//button[@id='finish']").click();
  45 | await page.waitForTimeout(2000);
  46 | 
  47 | await expect(page.locator(".checkout_complete_container")).toContainText("Thank you for your order!");
  48 | await page.waitForTimeout(5000);
  49 | 
  50 | 
  51 | });
```