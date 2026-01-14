const { By } = require("selenium-webdriver");

class InventoryItemPage {
  constructor(driver) {
    this.driver = driver;
    this.itemName = By.css(".inventory_details_name");
    this.itemPrice = By.css(".inventory_details_price");
    this.itemDesc = By.css(".inventory_details_desc");
    this.cartBadge = By.css(".shopping_cart_badge");
    this.addToCartBtn = By.css(".btn_inventory");
    this.backBtn = By.id("back-to-products");
  }

  async open(itemId = 4) {
    await this.driver.get(`https://www.saucedemo.com/inventory-item.html?id=${itemId}`);
  }

  async getName() {
    return await this.driver.findElement(this.itemName).getText();
  }

  async getPrice() {
    return await this.driver.findElement(this.itemPrice).getText();
  }

  async getCartCount() {
    const badge = await this.driver.findElement(this.cartBadge);
    return await badge.getText();
  }

  async addToCart() {
    await this.driver.findElement(this.addToCartBtn).click();
  }

  async goBack() {
    await this.driver.findElement(this.backBtn).click();
  }
}

module.exports = InventoryItemPage;
