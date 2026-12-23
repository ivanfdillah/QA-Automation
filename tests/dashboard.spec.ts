import { Page, Locator } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class DashboardPage extends BasePage {
  readonly loginHeading: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    this.loginHeading = page.getByRole('heading', {
      name: 'Masuk'
    });

    this.loginButton = page.getByRole('button', {
      name: 'Masuk'
    });
  }

  async openDashboard(): Promise<void> {
    await this.navigate('/dashboard');
  }

  async verifyRedirectToLogin(): Promise<void> {
    await this.page.waitForURL('**/login');
  }
}