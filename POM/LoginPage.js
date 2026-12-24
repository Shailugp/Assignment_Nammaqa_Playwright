class LoginPage {

    constructor(page) {
        this.page = page;
        this.userName = page.locator("//input[@id='user-name']");
        this.PWD = page.locator ("//input[@id='password']");
        this.signInBtn = page.locator("//input[@id='login-button']");
    }

    async goto() {
        await this.page.goto("https://www.saucedemo.com");
    }

    async validLogIn(username, password) {

        await this.userName.fill(username);
        await this.PWD.fill(password);
        await this.signInBtn.click();  
        
    }
}
module.exports = LoginPage;

