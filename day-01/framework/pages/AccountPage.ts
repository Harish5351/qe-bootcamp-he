import type { Page } from '@playwright/test';
import locators from '../locators/account.json';
import { BasePage } from './BasePage';

/** The account options in the main menu and the log in form. */
export class AccountPage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators);
  }

  async logIn(username: string, password: string) {
    await this.locator('openLogIn').click();
    await this.fillField(this.locator('username'), username);
    await this.fillField(this.locator('password'), password);
    await this.locator('submitLogIn').click();
  }

  /** Logs out and waits until the store offers to log in again. */
  async logOut() {
    // Log in is visible before the home page has loaded, but it does not work until then.
    await Promise.all([
      this.page.waitForEvent('domcontentloaded'),
      this.locator('logOut').click(),
    ]);
    await this.expect(this.locator('openLogIn')).toBeVisible();
  }

  async expectWelcome(username: string) {
    await this.expect(this.locator('welcome', { username })).toBeVisible();
  }

  async expectLogOutOffered() {
    await this.expect(this.locator('logOut')).toBeVisible();
    await this.expect(this.locator('openLogIn')).toBeHidden();
  }
}
