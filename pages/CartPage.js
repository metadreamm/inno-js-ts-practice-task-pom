const { By } = require("selenium-webdriver");

class CartPage {
  constructor(driver) {
    this.driver = driver;
    this.cartItems = By.css(".cart_item");
    this.removeBtn = By.css(".cart_button");
    this.checkoutBtn = By.id("checkout");
    this.continueShoppingBtn = By.id("continue-shopping");
  }

  async open() {
    await this.driver.get("https://www.saucedemo.com/cart.html");
  }

  async getItemsCount() {
    const items = await this.driver.findElements(this.cartItems);
    return items.length;
  }

  async removeFirstItem() {
    await this.driver.findElement(this.removeBtn).click();
  }

  async checkout() {
    await this.driver.findElement(this.checkoutBtn).click();
  }

  async continueShopping() {
    await this.driver.findElement(this.continueShoppingBtn).click();
  }
}

module.exports = CartPage;
