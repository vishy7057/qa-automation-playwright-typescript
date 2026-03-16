# qa-automation-playwright-typescript

Playwright test suite covering UI and API automation as part of a QA engineering assessment.

UI tests run against [Swag Labs](https://www.saucedemo.com/) and API tests cover the Pet endpoints on [Swagger Petstore](https://petstore.swagger.io/). Both are written in TypeScript.

---

## Setup

You'll need Node.js 18+ installed.

```bash
git clone https://github.com/YOUR-USERNAME/qa-automation-playwright-typescript.git
cd qa-automation-playwright-typescript
npm install
npx playwright install chromium
```

---

## Running tests

```bash
# everything
npx playwright test

# UI only
npx playwright test tests/

# API only
npx playwright test api/

# HTML report
npx playwright test --reporter=html && npx playwright show-report
```

---

## Structure

```
├── tests/            # UI specs (auth, inventory, cart, checkout)
├── pages/            # Page Object Models
├── api/              # API specs (create, read, update, delete)
├── utils/            # Test data factory
├── flows.txt         # UI test scenarios
├── api-tests.md      # API test documentation
└── playwright.config.ts
```

---

## What's covered

**UI — Swag Labs**
- Login and authentication (valid, invalid, locked user, logout)
- Inventory page (product listing, sorting, navigation)
- Shopping cart (add, remove, persistence)
- Checkout flow (form validation, order summary, confirmation)

**API — Petstore `/pet` endpoints**
- POST /pet — create with different statuses and fields
- GET /pet/{id} and findByStatus
- PUT /pet and POST /pet/{id} — full and partial updates
- DELETE /pet/{id} — delete and verify removal

46 tests total, all passing.
