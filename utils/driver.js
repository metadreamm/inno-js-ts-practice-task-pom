// Creates and configures Chrome WebDriver instance for tests

const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
require("chromedriver");

module.exports = async () => {
  // Chrome options to disable popups that interfere with tests
  const options = new chrome.Options();
  options.addArguments("--disable-save-password-bubble");
  options.addArguments("--disable-notifications");
  options.addArguments("--disable-infobars");
  options.addArguments("--guest"); // ! avoid google change password pop-up

  const driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();
  return driver;
};
