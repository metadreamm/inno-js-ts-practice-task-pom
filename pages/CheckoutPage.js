const { By, until } = require("selenium-webdriver");

class CheckoutPage {
  constructor(driver) {
    this.driver = driver;
    this.firstNameInput = By.id("first-name");
    this.lastNameInput = By.id("last-name");
    this.postCodeInput = By.id("postal-code");
    this.continueBtn = By.id("continue");
    this.cancelBtn = By.id("cancel");
    this.finishBtn = By.id("finish");
    this.error = By.css('[data-test="error"]');
    this.completeHeader = By.css(".complete-header");
  }

  async fillForm(firstName, lastName, postCode) {
    await this.driver.findElement(this.firstNameInput).sendKeys(firstName);
    await this.driver.findElement(this.lastNameInput).sendKeys(lastName);
    await this.driver.findElement(this.postCodeInput).sendKeys(postCode);
  }

  async continue() {
    await this.driver.findElement(this.continueBtn).click();
  }

  async finish() {
    await this.driver.wait(until.elementLocated(this.finishBtn), 3000);
    await this.driver.findElement(this.finishBtn).click();
  }

  async getError() {
    try {
      return await this.driver.findElement(this.error).getText();
    } catch {
      return null;
    }
  }

  async getCompleteMessage() {
    await this.driver.wait(until.elementLocated(this.completeHeader), 3000);
    return await this.driver.findElement(this.completeHeader).getText();
  }
}

module.exports = CheckoutPage;
