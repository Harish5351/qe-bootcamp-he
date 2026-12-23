import type { Page } from '@playwright/test';
import locators from '../locators/account.json';
import { BasePage } from './BasePage';

/** The account options in the main menu and the log in form. */
export class AccountPage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators);
  }

  async logIn(username: string, password: string): Promise<void> {
    await this.locator('openLogIn').click();
    await this.fillField(this.locator('username'), username);
    await this.fillField(this.locator('password'), password);
    await this.locator('submitLogIn').click();
  }

  async expectWelcome(username: string): Promise<void> {
    await this.expect(this.locator('welcome', { username })).toBeVisible();
  }

  async expectLogOutOffered(): Promise<void> {
    await this.expect(this.locator('logOut')).toBeVisible();
    await this.expect(this.locator('openLogIn')).toBeHidden();
  }
}
