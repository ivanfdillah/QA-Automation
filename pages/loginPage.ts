import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    this.heading = page.getByRole('heading', {
      name: 'Masuk'
    });

    this.emailInput = page.getByRole('textbox').first();

    this.passwordInput = page.locator('input[type="password"]');

    this.loginButton = page.getByRole('button', {
      name: 'Masuk'
    });
  }

  async verifyLoginPage(): Promise<void> {
    await this.heading.waitFor({
      state: 'visible'
    });
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await this.loginButton.click();
  }
}