# Playwright UI Test Automation

Automated UI tests for the SauceDemo e-commerce website using Playwright and JavaScript.

## What is tested
- Login with a valid user
- Login with a wrong password (error message shown)
- Login with a locked-out user (error message shown)
- Login with an empty username (error message shown)

## Tools used
- Playwright
- JavaScript (Node.js)
- GitHub Actions (tests run automatically on every push)

## How to run
1. Install Node.js
2. Clone this repo
3. Run `npm install`
4. Run `npx playwright install`
5. Run tests: `npx playwright test`
6. View report: `npx playwright show-report`

## Test report
![Test report](playwright-report.png)