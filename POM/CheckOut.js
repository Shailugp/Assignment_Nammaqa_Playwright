class CheckOut {
    constructor(page) {
        this.page=page;
                this.CheckOut = page.locator("//button[@id='checkout']");
                this.fstName = page.locator("//input[@id='first-name']");
                this.lstName = page.locator("//input[@id='last-name']");
                this.pinCode= page.locator("//input[@id='postal-code']");
                this.continue = page.locator("//input[@id='continue']");
                this.complete = page.locator("//button[@id='finish']");


    }

    async checkOutPage(FirstName, LastName, pincode) {
        await this.CheckOut.click();
        await this.fstName.fill(FirstName);
        await this.lstName.fill(LastName);
        await this.pinCode.fill(pincode);
        await this.continue.click();
        await this.complete.click();


    }
}
module.exports = CheckOut;