const getDriver = require("../utils/driver");
const assert = require("node:assert");
const LoginPage = require("../pages/LoginPage");
const InventoryPage = require("../pages/InventoryPage");
const CartPage = require("../pages/CartPage");

async function login(driver) {
  const loginPage = new LoginPage(driver);
  await loginPage.open();
  await loginPage.login("standard_user", "secret_sauce");
}

async function testRemoveFromCart() {
  console.log("TEST: remove from cart");
  const driver = await getDriver();

  try {
    await login(driver);
    const inventory = new InventoryPage(driver);
    await inventory.addFirstItemToCart();

    const cart = new CartPage(driver);
    await cart.open();
    // await driver.sleep(1000);

    const before = await cart.getItemsCount();
    await cart.removeFirstItem();
    // await driver.sleep(1000);
    const after = await cart.getItemsCount();

    assert.ok(before === 1 && after === 0, "FAIL: Item should be removed");
    console.log("PASS: remove from cart");
  } finally {
    await driver.quit();
  }
}

async function testContinueShopping() {
  console.log("TEST: continue shopping");
  const driver = await getDriver();

  try {
    await login(driver);
    const cart = new CartPage(driver);
    await cart.open();
    await cart.continueShopping();
    // await driver.sleep(1000);

    const url = await driver.getCurrentUrl();
    assert.ok(url.includes("inventory.html"), "FAIL: Should redirect to inventory");
    console.log("PASS: continue shopping");
  } finally {
    await driver.quit();
  }
}

(async () => {
  await testRemoveFromCart();
  await testContinueShopping();
  console.log("All cart tests passed!");
})();
