import type { Page } from '@playwright/test';
import locators from '../locators/checkout.json';
import { BasePage } from './BasePage';

export interface OrderDetails {
  name: string;
  country: string;
  city: string;
  card: string;
  month: string;
  year: string;
}

const orderFields = ['name', 'country', 'city', 'card', 'month', 'year'] as const;

export class CheckoutPage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators);
  }

  /** Fills in the given details and buys. Waits until the store has cleared the cart. */
  async purchase(details: Partial<OrderDetails>) {
    await this.fillIn(details);
    // The confirmation appears before the cart is cleared, and leaving the page too early
    // could stop that request.
    await Promise.all([
      this.page.waitForResponse(
        (response) =>
          response.url().endsWith('/deletecart') && response.request().method() === 'POST',
      ),
      this.locator('purchase').click(),
    ]);
  }

  /** Fills in the given details, tries to buy and returns the message that rejects the order. */
  async purchaseRejected(details: Partial<OrderDetails>) {
    await this.fillIn(details);
    return this.messageAfter(() => this.locator('purchase').click());
  }

  async closeForm() {
    await this.locator('closeForm').click();
    await this.expect(this.locator('form')).toBeHidden();
  }

  async closeConfirmation() {
    await this.locator('closeConfirmation').click();
  }

  async expectTotal(total: string) {
    await this.expect(this.locator('total')).toHaveText(`Total: ${total}`);
  }

  /** Checks that the form asks for exactly these details, in this order. */
  async expectFields(labels: string[]) {
    await this.expect(this.locator('fieldLabels')).toHaveText(labels);
    for (const field of orderFields) {
      await this.expect(this.locator(field)).toBeEditable();
    }
  }

  async expectNoConfirmation() {
    await this.expect(this.locator('confirmationHeading')).toBeHidden();
  }

  /** Checks that the order has an ID and that the confirmation shows all these details. */
  async expectConfirmation(details: string[]) {
    await this.expect(this.locator('confirmationHeading')).toBeVisible();
    await this.expect(this.locator('orderId')).toBeVisible();
    for (const detail of details) {
      await this.expect(this.locator('confirmationDetails')).toContainText(detail);
    }
  }

  private async fillIn(details: Partial<OrderDetails>) {
    for (const field of orderFields) {
      const value = details[field];
      if (value !== undefined) await this.fillField(this.locator(field), value);
    }
  }
}
