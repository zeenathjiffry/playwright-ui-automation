# Playwright UI Test Automation

Automated UI tests for the SauceDemo e-commerce website using Playwright and JavaScript.

## What is tested
**Login**
- Valid user logs in successfully
- Wrong password shows an error
- Locked-out user cannot log in
- Empty username shows an error

**Shopping**
- Add a product to the cart
- Remove a product from the cart
- Sort products by price (low to high)
- Complete checkout successfully
- Checkout with empty fields shows an error

## Tools used
- Playwright
- JavaScript (Node.js)
- Page Object Model (POM)
- Test data stored in JSON
- GitHub Actions (tests run automatically on every push)

## Project structure
- `pages/` – page classes with locators and actions (POM)
- `test-data/` – test users and customer details
- `tests/` – login and shopping test cases

## How to run
1. Install Node.js
2. Clone this repo
3. Run `npm install`
4. Run `npx playwright install`
5. Run tests: `npx playwright test`
6. View report: `npx playwright show-report`

## Test report
![Test report](playwright-report.png)