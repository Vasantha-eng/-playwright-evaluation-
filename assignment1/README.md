# OrangeHRM Playwright POM Framework

End-to-end Playwright TypeScript framework using the Page Object Model, targeting [opensource-demo.orangehrmlive.com](https://opensource-demo.orangehrmlive.com).

## Structure

- `pages/` — Page Object classes: `LoginPage`, `DashboardPage`, `EmployeeListPage`, `AddEmployeePage`
- `tests/` — Spec files: `login.spec.ts`, `employee.spec.ts`
- `playwright.config.ts` — retries, screenshots, trace, HTML reporter

## Setup

```bash
npm install
npx playwright install
```

## Scripts

```bash
npm run regression   # run full test suite
npm run smoke        # run tests tagged @smoke
npm run report       # open the last HTML report
```

## Credentials

Login: `Admin` / `admin123`
