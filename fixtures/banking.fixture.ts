import { test as base } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OpenAccountPage } from '../pages/OpenAccountPage.js';
import { TransferFundsPage } from '../pages/TransferFundsPage.js';

type BankingFixtures = {
  registerPage: RegisterPage;
  loginPage: LoginPage;
  openAccountPage: OpenAccountPage;
  transferFundsPage: TransferFundsPage;
};

export const test = base.extend<BankingFixtures>({
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  openAccountPage: async ({ page }, use) => use(new OpenAccountPage(page)),
  transferFundsPage: async ({ page }, use) => use(new TransferFundsPage(page))
});

export { expect } from '@playwright/test';
