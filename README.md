# Playwright Login Automation — POM Pattern

> A production-grade test automation suite for login flows using Playwright and the Page Object Model pattern.

## Overview

This project demonstrates professional-level QA automation practices applied to a login module. It serves both as a portfolio piece and as a reference implementation of POM in TypeScript + Playwright.

**Application Under Test (AUT):** [The Internet — Herokuapp](https://the-internet.herokuapp.com/login)

---

## Project Structure

```
playwright-login-pom/
├── playwright.config.ts        # Global Playwright configuration
├── src/
│   ├── pages/
│   │   ├── BasePage.ts         # Abstract base class for all Page Objects
│   │   ├── LoginPage.ts        # Login form Page Object
│   │   └── DashboardPage.ts    # Secure area Page Object
│   ├── tests/
│   │   └── login.spec.ts       # Complete login test suite
│   ├── fixtures/
│   │   └── pages.fixture.ts    # Playwright fixtures for POM injection
│   └── utils/
│       └── testData.ts         # Centralized test data
├── docs/
│   └── decisions/
│       └── ADR-001-pom-pattern.md
└── CLAUDE.md                   # AI context file
```

---

## Key Design Principles

### 1. Page Object Model (POM)
Each page/component of the application has its own class. Tests never interact with DOM selectors directly.

```typescript
// ❌ Without POM
await page.locator('#username').fill('tomsmith');
await page.locator('button[type="submit"]').click();

// ✅ With POM
await loginPage.login('tomsmith', 'SuperSecretPassword!');
```

### 2. Fluent POM (Page Chaining)
Actions that cause navigation return the next page object, making test flow natural:

```typescript
const dashboard = await loginPage.loginSuccessfully(user, pass);
await dashboard.assertOnDashboard();

const loginPageAgain = await dashboard.logout();
await loginPageAgain.assertFlashMessageContains('logged out');
```

### 3. Playwright Fixtures
Page Objects are injected via fixtures — no manual instantiation in tests:

```typescript
test('login test', async ({ loginPage }) => {
  // loginPage is already instantiated AND navigated to /login
  await loginPage.assertLoginFormVisible();
});
```

### 4. Test Data Centralization
No magic strings in test files:

```typescript
// ❌ Magic strings
await loginPage.login('tomsmith', 'SuperSecretPassword!');

// ✅ Centralized data
await loginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);
```

---

## Test Coverage

| Category              | Tests | Tags       |
|-----------------------|-------|------------|
| Page rendering        | 2     | @smoke     |
| Successful login      | 3     | @smoke     |
| Logout flow           | 2     | @smoke     |
| Invalid credentials   | 3     | @regression|
| Edge cases (security) | 5     | @regression|
| **Total**             | **15**|            |

---

## Setup & Execution

```bash
# Install dependencies
npm install
npx playwright install

# Run all tests
npm test

# Run only smoke tests (CI fast path)
npm run test:smoke

# Run with browser visible (debugging)
npm run test:headed

# Interactive UI mode
npm run test:ui

# View HTML report
npm run test:report
```

---

## Cross-Browser Coverage

Configured for:
- Chromium (Desktop)
- Firefox (Desktop)
- WebKit / Safari (Desktop)
- Chrome Mobile (Pixel 5)

---

## Author
Melvin — QA Automation Engineer | Systems Engineer  
GitHub: [@melvin01RD](https://github.com/melvin01RD)
