import type { Page } from '@playwright/test';
import locators from '../locators/product.json';
import { BasePage } from './BasePage';

export interface ProductDetails {
  name: string;
  price: string;
  description: string;
}

export class ProductPage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators);
  }

  /** Adds the product and closes the message that the store then shows. */
  async addToCart(): Promise<void> {
    const message = this.page.waitForEvent('dialog');
    await this.locator('addToCart').click();
    await (await message).accept();
  }

  async expectDetails({ name, price, description }: ProductDetails): Promise<void> {
    await this.expect(this.locator('name')).toHaveText(name);
    await this.expect(this.locator('price')).toHaveText(price);
    await this.expect(this.locator('description')).toHaveText(description);
    await this.expect(this.locator('image')).toBeVisible();
    await this.expect(this.locator('image')).not.toHaveJSProperty('naturalWidth', 0);
  }

  async expectCanAddToCart(): Promise<void> {
    await this.expect(this.locator('addToCart')).toBeVisible();
  }
}
