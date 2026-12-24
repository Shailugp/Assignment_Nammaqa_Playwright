const {test, expect} = require('@playwright/test');
const LoginPage = require('../POM/LoginPage.js');
const PLP = require('../POM/PLP.js');
const CheckOut = require('../POM/CheckOut.js');
test("E2E flow of Sauce labs", async ({page}) => 
{
    const  username = "standard_user";
    const password = "secret_sauce";
    const firstName = "Shailashree";
    const lastName = "GP";
    const Pincode = "560029";
    
//await page.goto("https://www.saucedemo.com");
//await page.locator("//input[@id='user-name']").fill("standard_user");
//await page.locator("//input[@id='password']"). fill("secret_sauce");
//await page.locator("//input[@id='login-button']").click();
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.validLogIn(username, password);
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");


//await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
//await page.locator("//a[@class='shopping_cart_link']").click();

const plp = new PLP(page);
await plp.addItem();
await expect(page.locator("//div[@class='cart_item']")).toBeVisible();



//await page.locator("//button[@id='checkout']").click();
/*await page.locator("//input[@id='first-name']").fill("Shailashree");
await page.locator("//input[@id='last-name']").fill("GP");
await page.locator("//input[@id='postal-code']").fill("560032");
await page.locator("//input[@id='continue']").click();
await page.locator("//button[@id='finish']").click();*/

const checkout = new CheckOut(page);
await checkout.checkOutPage(firstName, lastName, Pincode);
await expect(page.locator(".checkout_complete_container")).toContainText("Thank you for your order!");

});