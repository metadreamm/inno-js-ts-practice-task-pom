# Swag Labs Automation Tests

Automation tests for [Swag Labs](https://www.saucedemo.com/) using Selenium WebDriver and Node.js.

## Pages Covered

- Login Page
- Inventory Page
- Inventory Item Page
- Cart Page
- Checkout (bonus)

## Setup

```bash
npm install
```

## Run Tests

```bash
npm test
```

OR

```bash
node .\tests\[test_file_name]
```

## Project Structure

```
├── pages/           # Page Object classes
├── tests/           # Test files
├── utils/           # Driver configuration
└── package.json
```

## Users Tested

- standard_user
- locked_out_user
