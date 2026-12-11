# ParaBank Playwright Framework

A beginner-friendly end-to-end test framework for the ParaBank demo application.

## Included scenarios

1. Register a **new user on every test run** using Faker-generated data.
2. Log in with the newly registered user.
3. Open a new savings account and capture its account number.
4. Transfer funds between the user's accounts.
5. Validate key success messages and publish an HTML report.

## Framework structure

```text
ParaBank_Playwright_Framework/
├── fixtures/
│   └── banking.fixture.ts
├── pages/
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── OpenAccountPage.ts
│   └── TransferFundsPage.ts
├── tests/
│   └── banking-workflow.spec.ts
├── utils/
│   └── testData.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Setup on Windows

Open this folder in VS Code. Open **Terminal → New Terminal**, then run each command:

```bash
npm install
npx playwright install chromium
```

Run the test:

```bash
npx playwright test
```

Run with a visible browser:

```bash
npx playwright test --headed
```

Run TypeScript checks:

```bash
npm run typecheck
```

Open the HTML report after a test run:

```bash
npx playwright show-report
```

## Important notes

- The test is intentionally one serial workflow because the later steps need the user and account created by earlier steps.
- No saved browser `storageState` file is needed. The workflow registers and logs in during the same test, so you will not get the `playwright/.auth/user.json` missing-file error.
- ParaBank is a public demo site. It can be slow or temporarily unavailable; rerun if the site is down.
- If the demo site's labels or messages change, update the selectors/assertions in the relevant page object.
- The test creates demo data on the ParaBank site each time it runs.

## GitHub

```bash
git init
git add .
git commit -m "Add ParaBank Playwright framework"
```

Create an empty GitHub repository, then connect and push using the commands GitHub provides, typically:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git branch -M main
git push -u origin main
```
