const { By, until } = require("selenium-webdriver");

// Represents the Login page of Swag Labs
class LoginPage {
  constructor(driver) {
    this.driver = driver;
    this.username = By.id("user-name");
    this.password = By.id("password");
    this.btn = By.id("login-button");
    this.error = By.xpath('//h3[@data-test="error"]');
  }

  async open() {
    await this.driver.get("https://www.saucedemo.com/");
  }
  async login(user, password) {
    await this.driver.findElement(this.username).sendKeys(user);
    await this.driver.findElement(this.password).sendKeys(password);
    await this.driver.findElement(this.btn).click();
  }

  // Waits for error message and returns its text, or null if not found
  async getError() {
    const errorEl = By.xpath('//h3[@data-test="error"]');
    try {
      await this.driver.wait(until.elementLocated(errorEl), 2000);
      return await this.driver.findElement(errorEl).getText();
    } catch {
      return null;
    }
  }
}

module.exports = LoginPage;
