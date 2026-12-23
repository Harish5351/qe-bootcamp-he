import type { Page } from '@playwright/test';
import locators from '../locators/cart.json';
import { BasePage } from './BasePage';
import type { Product } from './HomePage';

export class CartPage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators);
  }

  async open(): Promise<void> {
    await this.followLink(this.locator('cartLink'));
  }

  async startOrder(): Promise<void> {
    await this.locator('placeOrder').click();
  }

  /** Checks the exact contents in any order, because the store does not keep a fixed order. */
  async expectContents(products: Product[], total: string): Promise<void> {
    await this.expect(this.locator('rows')).toHaveCount(products.length);
    for (const { name, price } of products) {
      const copies = products.filter((product) => product.name === name).length;
      await this.expect(this.locator('productRow', { product: name, price })).toHaveCount(copies);
    }
    await this.expect(this.locator('total')).toHaveText(total);
  }
}
