# EPAM Final Task - Zaluzhnyi Oleksiy
# Dynamic Content Flow

This project implements the “Dynamic Content” flow for `https://www.saucedemo.com/` using:

- **Tool**: WebdriverIO
- **Approach**: **BDD** with Cucumber (Given/When/Then)
- **Pattern**: **Page Object Model (POM)**
- **Browsers**: **Edge + Firefox** (run in **parallel**)
- **Reporting**: **Allure**
- **Bonus**: simple **custom logger** that prints which product is being verified

## Prerequisites

- **Node.js LTS** installed (so `node` and `npm` are available in terminal)
- Browsers installed:
  - Microsoft Edge
  - Firefox
- **Java** installed (required by `allure-commandline`)

## Install

```bash
npm install
```

## Run tests (Edge + Firefox in parallel)

```bash
npm test
```

## Run tests in a single browser

```bash
npm run test:edge     # only Microsoft Edge
npm run test:firefox  # only Firefox
```

## Run only smoke tests

```bash
npm run test:smoke
```

## Allure report

Generate the report:

```bash
npm run report:generate
```

Open the report:

```bash
npm run report:open
```

## What’s covered

- **UC-1 Product Details Verification**
  - Login with `standard_user`
  - Parameterized product selection (Scenario Outline)
  - Capture **Price + Description** on Inventory
  - Validate **Price + Description** on Details match Inventory
  - Add to cart from Details and verify cart badge

- **UC-2 Footer & Social Links**
  - Scroll to footer
  - Verify Twitter/Facebook/LinkedIn links exist
  - Verify each opens the correct URL in a new tab/window

## Project structure

- `wdio.conf.js`: WDIO runner config (parallel capabilities + Allure + Cucumber)
- `features/`: Cucumber feature(s) + step definitions + hooks
- `src/pages/`: Page Objects (POM)
- `src/utils/logger.js`: lightweight custom logger

