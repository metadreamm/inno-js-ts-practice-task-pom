const { By, until } = require("selenium-webdriver");

class InventoryPage {
  constructor(driver) {
    this.driver = driver;
    this.addToCartBtn = By.css(".btn_inventory");
    this.cartBadge = By.css(".shopping_cart_badge");
    this.cartLink = By.css(".shopping_cart_link");
    this.sortDropdown = By.css(".product_sort_container");
    this.itemNames = By.css(".inventory_item_name");
    this.itemPrices = By.css(".inventory_item_price");
  }

  async open() {
    await this.driver.get("https://www.saucedemo.com/inventory.html");
  }

  async addFirstItemToCart() {
    const btn = await this.driver.findElement(this.addToCartBtn);
    await btn.click();
  }

  async getCartCount() {
    try {
      await this.driver.wait(until.elementLocated(this.cartBadge), 2000);
      const badge = await this.driver.findElement(this.cartBadge);
      return parseInt(await badge.getText());
    } catch {
      return 0;
    }
  }

  async sortBy(value) {
    const dropdown = await this.driver.findElement(this.sortDropdown);
    await dropdown.click();
    await dropdown.findElement(By.css(`option[value="${value}"]`)).click();
  }

  async getItemNames() {
    const elements = await this.driver.findElements(this.itemNames);
    return Promise.all(elements.map((el) => el.getText()));
  }

  async getItemPrices() {
    const elements = await this.driver.findElements(this.itemPrices);
    const texts = await Promise.all(elements.map((el) => el.getText()));
    return texts.map((t) => parseFloat(t.replace("$", "")));
  }
}

module.exports = InventoryPage;
