import{test, expect} from '@playwright/test';
import 'dotenv/config';

test("E2E flow of Sauce labs", async ({page}) => 
{
await page.goto("https://www.saucedemo.com");
await page.waitForTimeout(2000);

await page.locator("//input[@id='user-name']").fill("standard_user");
await page.waitForTimeout(2000);

await page.locator("//input[@id='password']"). fill("secret_sauce");
await page.waitForTimeout(3000);

await page.locator("//input[@id='login-button']").click();
await page.waitForTimeout(2000);

await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
await page.waitForTimeout(2000);


await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
await page.waitForTimeout(2000);

await page.locator("//a[@class='shopping_cart_link']").click();
await page.waitForTimeout(2000);

await expect(page.locator("//div[@class='cart_item']")).toBeVisible();

await page.locator("//button[@id='checkout']").click();
await page.waitForTimeout(2000);

await page.locator("//input[@id='first-name']").fill("Shailashree");
await page.waitForTimeout(2000);

await page.locator("//input[@id='last-name']").fill("GP");
await page.waitForTimeout(2000);

await page.locator("//input[@id='postal-code']").fill("560032");
await page.waitForTimeout(2000);

await page.locator("//input[@id='continue']").click();
await page.waitForTimeout(2000);

await page.locator("//button[@id='finish']").click();
await page.waitForTimeout(2000);

await expect(page.locator(".checkout_complete_container")).toContainText("Thank you for your order!");
await page.waitForTimeout(5000);


});