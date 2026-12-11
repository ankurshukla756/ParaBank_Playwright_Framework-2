import { expect, Page } from '@playwright/test';

export class OpenAccountPage {
  constructor(private readonly page: Page) {}

  async openSavingsAccount(): Promise<string> {
    await this.page.getByRole('link', { name: 'Open New Account' }).click();
    await expect(this.page.getByRole('heading', { name: 'Open New Account' })).toBeVisible();

    await this.page.locator('#type').selectOption({ label: 'SAVINGS' });
    const fromAccount = this.page.locator('#fromAccountId');
    await expect(fromAccount.locator('option')).toHaveCount(1, { timeout: 10_000 });
    await fromAccount.selectOption({ index: 0 });

    await this.page.getByRole('button', { name: 'Open New Account' }).click();
    await expect(this.page.getByText(/Account Opened!/)).toBeVisible();
//Congratulations, your account is now open.
    const accountLink = this.page.locator('#newAccountId');
    await expect(accountLink).toBeVisible();
    const accountId = (await accountLink.innerText()).trim();
    expect(accountId).not.toBe('');
    return accountId;
  }
}
