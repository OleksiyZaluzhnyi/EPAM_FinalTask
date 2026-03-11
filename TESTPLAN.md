# Test Plan — SauceDemo “Dynamic Content” Flow

## Scope

Project under test: `https://www.saucedemo.com/`

- **UC‑1 Product Details Verification**
  - Login as `standard_user`
  - Open a product details page by product name (parameterized)
  - Validate **Price** and **Description** on Details page match Inventory page
  - Add item to cart from Details page
  - Verify cart badge count
- **UC‑2 Footer & Social Links**
  - Scroll to footer
  - Verify Twitter / Facebook / LinkedIn links exist
  - Verify each link opens in a new tab/window and URL is correct
    - Note: Twitter can redirect to `x.com`, so URL check allows both hosts

## Test Data

- Username: `standard_user`
- Password: `secret_sauce`
- Product name (example): `Sauce Labs Fleece Jacket`
  - Can be extended by adding rows in `features/dynamic_content.feature` (Examples table)

## Browsers / Execution

- Default run: **Edge + Firefox in parallel**
  - `npm test`
- Single browser run:
  - `npm run test:edge`
  - `npm run test:firefox`
- Smoke run (only scenarios tagged `@smoke`):
  - `npm run test:smoke`

## Assertions

- Inventory vs Details data match:
  - `price` equality
  - `description` equality
- Cart:
  - badge equals `1` after adding the product
- Footer:
  - social links exist
  - href contains expected domain
  - new tab/window URL contains expected host/path

## Reporting

- Allure results: `allure-results/`
- Generate report:
  - `npm run report:generate`
- Open report:
  - `npm run report:open`

