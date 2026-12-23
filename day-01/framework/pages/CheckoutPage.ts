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

export class CheckoutPage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators);
  }

  async purchase(order: OrderDetails): Promise<void> {
    for (const field of ['name', 'country', 'city', 'card', 'month', 'year'] as const) {
      await this.fillField(this.locator(field), order[field]);
    }
    await this.locator('purchase').click();
  }

  /** Checks that the order has an ID and that the confirmation shows all these details. */
  async expectConfirmation(details: string[]): Promise<void> {
    await this.expect(this.locator('confirmationHeading')).toBeVisible();
    await this.expect(this.locator('orderId')).toBeVisible();
    for (const detail of details) {
      await this.expect(this.locator('confirmationDetails')).toContainText(detail);
    }
  }
}
