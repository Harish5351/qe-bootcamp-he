import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { config } from '../config';
import { resolveLocator } from '../support/locators';
import type { LocatorDefinition } from '../support/locators';

export abstract class BasePage<Name extends string> {
  /** Web-first assertions that use the timeout of the current environment. */
  protected readonly expect = expect.configure({ timeout: config.timeouts.expect });

  protected constructor(
    protected readonly page: Page,
    private readonly locators: Record<Name, LocatorDefinition>,
    /** The address path of the page. Forms that open on top of a page have none. */
    private readonly path?: RegExp,
  ) {}

  isOpen() {
    return this.path?.test(new URL(this.page.url()).pathname) ?? false;
  }

  async reload() {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }

  async expectOpen() {
    await this.expect(this.page).toHaveURL(({ pathname }) => this.path?.test(pathname) ?? false);
  }

  /** Opens a path relative to the base URL. */
  protected async goto(path = '') {
    // Assertions wait for the content they need, so there is no need to wait for every image.
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /** Clicks a link and waits for its page, using the navigation timeout. */
  protected async followLink(link: Locator) {
    const target = await link.evaluate((element: HTMLAnchorElement) => element.href);
    await link.click();
    await this.page.waitForURL(target, { waitUntil: 'domcontentloaded' });
  }

  /** Does something that makes the store show a message. Closes the message and returns its text. */
  protected async messageAfter(action: () => Promise<void>) {
    // The message blocks the page, so it has to be closed while the action is still running.
    const message = this.page.waitForEvent('dialog').then(async (dialog) => {
      const text = dialog.message();
      await dialog.accept();
      return text;
    });
    const [text] = await Promise.all([message, action()]);
    return text;
  }

  /**
   * Fills a field and makes sure that it kept the text. The store's dialogs take the focus
   * when they finish opening, so text that is entered at that moment can get lost.
   */
  protected async fillField(field: Locator, value: string) {
    await this.expect(async () => {
      await field.fill(value);
      // Compared here, so that a failure does not print the value. It can be a password.
      const kept = (await field.inputValue()) === value;
      this.expect(kept, 'The field should keep the text that was entered').toBe(true);
    }).toPass({ timeout: config.timeouts.action });
  }

  protected locator(name: Name, values?: Record<string, string>) {
    return resolveLocator(this.page, this.locators[name], values);
  }
}
