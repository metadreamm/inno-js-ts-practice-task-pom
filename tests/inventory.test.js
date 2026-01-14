const getDriver = require("../utils/driver");
const assert = require("node:assert");
const LoginPage = require("../pages/LoginPage");
const InventoryPage = require("../pages/InventoryPage");

async function login(driver) {
  const loginPage = new LoginPage(driver);
  await loginPage.open();
  await loginPage.login("standard_user", "secret_sauce");
}

async function testAddToCart() {
  console.log("TEST: add to cart");
  const driver = await getDriver();

  try {
    await login(driver);
    const page = new InventoryPage(driver);

    await page.addFirstItemToCart();
    const count = await page.getCartCount();
    // await driver.sleep(1000);

    assert.ok(count === 1, `FAIL: Expected cart count 1, got ${count}`);
  } finally {
    await driver.quit();
  }
}

async function testSortByNameAZ() {
  console.log("TEST: sort by name A-Z");
  const driver = await getDriver();

  try {
    await login(driver);
    const page = new InventoryPage(driver);

    await page.sortBy("az");
    // await driver.sleep(1000);
    const names = await page.getItemNames();
    const sorted = [...names].sort();

    assert.deepStrictEqual(names, sorted, "FAIL: Items not sorted A-Z");
    console.log("PASS: sort by name A-Z");
  } finally {
    await driver.quit();
  }
}

async function testSortByPriceLowHigh() {
  console.log("TEST: sort by price low-high");
  const driver = await getDriver();

  try {
    await login(driver);
    const page = new InventoryPage(driver);

    await page.sortBy("lohi");
    // await driver.sleep(1000);
    const prices = await page.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);

    assert.deepStrictEqual(prices, sorted, "FAIL: Prices not sorted low-high");
    console.log("PASS: sort by price low-high");
  } finally {
    await driver.quit();
  }
}

(async () => {
  await testAddToCart();
  await testSortByNameAZ();
  await testSortByPriceLowHigh();
  console.log("All inventory tests passed!");
})();
