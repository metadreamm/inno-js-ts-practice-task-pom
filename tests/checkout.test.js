const getDriver = require("../utils/driver");
const assert = require("node:assert");
const LoginPage = require("../pages/LoginPage");
const InventoryPage = require("../pages/InventoryPage");
const CartPage = require("../pages/CartPage");
const CheckoutPage = require("../pages/CheckoutPage");

async function login(driver) {
  const loginPage = new LoginPage(driver);
  await loginPage.open();
  await loginPage.login("standard_user", "secret_sauce");
}

async function testCheckoutComplete() {
  console.log("TEST: complete checkout");
  const driver = await getDriver();

  try {
    await login(driver);

    const inventory = new InventoryPage(driver);
    await inventory.addFirstItemToCart();

    const cart = new CartPage(driver);
    await cart.open();
    await cart.checkout();

    const checkout = new CheckoutPage(driver);
    await checkout.fillForm("John", "Doe", "12345");
    // await driver.sleep(1000);
    await checkout.continue();
    // await driver.sleep(1000);
    await checkout.finish();
    // await driver.sleep(1000);

    const completeMessage = await checkout.getCompleteMessage();
    assert.ok(completeMessage.includes("Thank you"), "FAIL: Should show thank you message");
    console.log("PASS: complete checkout");
  } finally {
    await driver.quit();
  }
}

async function testCheckoutEmptyFields() {
  console.log("TEST: checkout empty fields");
  const driver = await getDriver();

  try {
    await login(driver);

    const inventory = new InventoryPage(driver);
    await inventory.addFirstItemToCart();

    const cart = new CartPage(driver);
    await cart.open();
    await cart.checkout();

    const checkout = new CheckoutPage(driver);
    await checkout.continue();
    // await driver.sleep(1000);

    const error = await checkout.getError();
    assert.ok(error && error.includes("First Name is required"), "FAIL: Should show error");
    console.log("PASS: checkout empty fields");
  } finally {
    await driver.quit();
  }
}

(async () => {
  await testCheckoutComplete();
  await testCheckoutEmptyFields();
  console.log("All checkout tests passed!");
})();
