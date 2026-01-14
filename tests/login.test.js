const getDriver = require("../utils/driver");
const assert = require("node:assert");
const LoginPage = require("../pages/LoginPage");

// Verify that locked_out_user cannot login and sees error message
async function testLockedOutUser() {
  console.log("TEST: locked_out_user login");
  const driver = await getDriver();

  try {
    const page = new LoginPage(driver);
    await page.open();
    await page.login("locked_out_user", "secret_sauce");
    // await driver.sleep(1000);

    const error = await page.getError();
    assert.ok(error && error.includes("locked out"), "FAIL: Expected locked out error");
    console.log("PASS: locked_out_user login");
    // await driver.sleep(1000);
  } finally {
    await driver.quit();
  }
}

async function testStandardUser() {
  console.log("TEST: standard_user login");
  const driver = await getDriver();

  try {
    const page = new LoginPage(driver);
    await page.open();
    await page.login("standard_user", "secret_sauce");
    // await driver.sleep(1000);

    const currentUrl = await driver.getCurrentUrl();
    assert.ok(currentUrl.includes("inventory"), "FAIL: Expected redirect to inventory");
    console.log("PASS: standard_user login");
    // await driver.sleep(1000);
  } finally {
    await driver.quit();
  }
}

async function testEmptyUsername() {
  console.log("TEST: empty username");
  const driver = await getDriver();

  try {
    const page = new LoginPage(driver);
    await page.open();
    await page.login("", "secret_sauce");
    // await driver.sleep(1000);

    const error = await page.getError();
    assert.ok(error && error.includes("Username is required"), "FAIL: Expected empty username error");
    console.log("PASS: empty username");
    // await driver.sleep(1000);
  } finally {
    await driver.quit();
  }
}

async function testEmptyPassword() {
  console.log("TEST: empty password");
  const driver = await getDriver();

  try {
    const page = new LoginPage(driver);
    await page.open();
    await page.login("standard_user", "");
    // await driver.sleep(1000);

    const error = await page.getError();
    assert.ok(error && error.includes("Password is required"), "FAIL: Expected empty password error");
    console.log("PASS: empty password");
    // await driver.sleep(1000);
  } finally {
    await driver.quit();
  }
}

async function testInvalidCredentials() {
  console.log("TEST: invalid credentials");
  const driver = await getDriver();

  try {
    const page = new LoginPage(driver);
    await page.open();
    await page.login("hello", "World!");
    // await driver.sleep(1000);

    const error = await page.getError();
    assert.ok(error && error.includes("do not match"), "FAIL: Expected invalid credentials error");
    console.log("PASS: invalid credentials");
    // await driver.sleep(1000);
  } finally {
    await driver.quit();
  }
}

// Run all tests
(async () => {
  await testStandardUser();
  await testLockedOutUser();
  await testEmptyUsername();
  await testEmptyPassword();
  await testInvalidCredentials();
  console.log("All login tests passed!");
})();
