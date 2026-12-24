class PLP {
    constructor(page) {
        this.page = page;
        this.addToCartBtn = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");
        this.CartLink = page.locator("//a[@class='shopping_cart_link']");
    }

    async addItem() {
        await this.addToCartBtn.click();
        await this.CartLink.click();



    }
}
module.exports = PLP;