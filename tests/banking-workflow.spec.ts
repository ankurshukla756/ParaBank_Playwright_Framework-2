import { test, expect } from '../fixtures/banking.fixture';
import { createRegistrationData } from '../utils/testData';

test('ParaBank end-to-end: register, open account and transfer funds', async ({
  page,
  registerPage,
  loginPage,
  openAccountPage,
  transferFundsPage
}) => {
  const user = createRegistrationData();

  // Scenario 1: Register a unique user on every run.
  await registerPage.goto();
  await registerPage.register(user);

  // Registration normally signs the user in automatically; verify the overview.
  await expect(page.getByRole('link', { name: 'Accounts Overview' })).toBeVisible();

  // Log out and log in explicitly to exercise the login page as well.
  await page.getByRole('link', { name: 'Log Out'}).click();
  await loginPage.login(user.username, user.password);

  // Scenario 2: Open a new savings account.
  const newAccountId = await openAccountPage.openSavingsAccount();
  expect(newAccountId).toMatch(/^\d+$/);

  // Scenario 3: Transfer funds between the original and newly opened accounts.
  const accountOptions = page.locator('#fromAccountId option');
  const originalAccountId = (await accountOptions.first().getAttribute('value')) ?? '';
  expect(originalAccountId).not.toBe('');
  expect(originalAccountId).not.toBe(newAccountId);

  await transferFundsPage.transferFunds(originalAccountId, newAccountId, '10');
});
