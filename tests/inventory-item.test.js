const getDriver = require("../utils/driver");
const assert = require("node:assert");
const LoginPage = require("../pages/LoginPage");
const InventoryItemPage = require("../pages/InventoryItemPage");

async function login(driver) {
  const loginPage = new LoginPage(driver);
  await loginPage.open();
  await loginPage.login("standard_user", "secret_sauce");
}

async function testItemDisplayed() {
  console.log("TEST: item details displayed");
  const driver = await getDriver();

  try {
    await login(driver);
    const page = new InventoryItemPage(driver);
    await page.open();
    // await driver.sleep(1000);

    const name = await page.getName();
    const price = await page.getPrice();

    assert.ok(name.length > 0, "FAIL: Item name should be displayed");
    assert.ok(price.includes("$"), "FAIL: Price should be displayed");
    console.log("PASS: item details displayed");
  } finally {
    await driver.quit();
  }
}

async function testAddToCartFromItem() {
  console.log("TEST: add to cart from item page");
  const driver = await getDriver();

  try {
    await login(driver);
    const page = new InventoryItemPage(driver);
    await page.open();
    await page.addToCart();
    // await driver.sleep(1000);

    const count = await page.getCartCount();
    assert.ok(count === "1", "FAIL: Cart should have 1 item");
    console.log("PASS: add to cart from item page");
  } finally {
    await driver.quit();
  }
}

async function testBackButton() {
  console.log("TEST: back to products");
  const driver = await getDriver();

  try {
    await login(driver);
    const page = new InventoryItemPage(driver);
    await page.open();
    await page.goBack();
    // await driver.sleep(1000);

    const url = await driver.getCurrentUrl();
    assert.ok(url.includes("inventory.html"), "FAIL: Should redirect to inventory");
    console.log("PASS: back to products");
  } finally {
    await driver.quit();
  }
}

(async () => {
  await testItemDisplayed();
  await testAddToCartFromItem();
  await testBackButton();
  console.log("All inventory item tests passed!");
})();
