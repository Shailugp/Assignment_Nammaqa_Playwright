import {type Page, type Locator} from '@playwright/test';
 export class loginPage {
    readonly UserName: Locator;
    readonly Password: Locator;
    readonly loginBtn: Locator;

    constructor(private readonly page:Page) {

      this.UserName = page .locator("#user-name"); // mention input id from elements page
      this.Password = page.locator("#password");   // mention input id from elements page
      this.loginBtn = page.locator("#login-button");  // mention input id from elements page
    }

    async goto() {
        await this.page.goto("process.env.BaseUrl");
    }

async login(useer:string, pass:string) {
    await this.UserName.fill("standard_user");
        await this.Password.fill("secret_sauce");
        await this.loginBtn.click();
}
 }

 