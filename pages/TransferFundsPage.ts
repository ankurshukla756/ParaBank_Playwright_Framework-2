import { expect, Page } from '@playwright/test';

export class TransferFundsPage {
  constructor(private readonly page: Page) {}

  async transferFunds(fromAccountId: string, toAccountId: string, amount: string) {
    await this.page.getByRole('link', { name: /transfer funds/i }).click();
    await expect(this.page.getByRole('heading', { name: /transfer funds/i })).toBeVisible();

    await this.page.locator('#amount').fill(amount);
    await this.page.locator('#fromAccountId').selectOption(fromAccountId);
    await this.page.locator('#toAccountId').selectOption(toAccountId);
    await this.page.getByRole('button', { name: /transfer/i }).click();

    await expect(this.page.getByText(/transfer complete/i)).toBeVisible();
    await expect(this.page.getByText(new RegExp(`${amount.replace('.', '\\.')}.*has been transferred`, 'i'))).toBeVisible();
  }
}
