import { expect, Page } from '@playwright/test';
import { RegistrationData } from '../utils/testData.js';

export class RegisterPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('https://parabank.parasoft.com/parabank/register.htm');
    await expect(this.page.getByRole('heading', { name: 'Signing up is easy!' })).toBeVisible();
  }

  async register(data: RegistrationData) {
    await this.page.locator('input[id="customer.firstName"]').fill(data.firstName);
    await this.page.locator('input[id="customer.lastName"]').fill(data.lastName);
    await this.page.locator('input[id="customer.address.street"]').fill(data.address);
    await this.page.locator('input[id="customer.address.city"]').fill(data.city);
    await this.page.locator('input[id="customer.address.state"]').fill(data.state);
    await this.page.locator('input[id="customer.address.zipCode"]').fill(data.zipCode);
    await this.page.locator('input[id="customer.phoneNumber"]').fill(data.phone);
    await this.page.locator('input[id="customer.ssn"]').fill(data.ssn);
    await this.page.locator('input[id="customer.username"]').fill(data.username);
    await this.page.locator('input[id="customer.password"]').fill(data.password);
    await this.page.locator('#repeatedPassword').fill(data.password);
    await this.page.getByRole('button', { name: /register/i }).click();

    await expect(this.page.getByText(/your account was created successfully/i)).toBeVisible();
  }
}
