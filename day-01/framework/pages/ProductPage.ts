import type { Page } from '@playwright/test';
import { storePagePaths } from '../config/storePages';
import locators from '../locators/product.json';
import { BasePage } from './BasePage';

export interface ProductDetails {
  name: string;
  price: string;
  description: string;
}

export class ProductPage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators, storePagePaths.product);
  }

  /** Adds the product and returns the message that the store then shows. */
  async addToCart() {
    return this.messageAfter(() => this.locator('addToCart').click());
  }

  async expectDetails({ name, price, description }: ProductDetails) {
    await this.expect(this.locator('name')).toHaveText(name);
    await this.expect(this.locator('price')).toHaveText(price);
    await this.expect(this.locator('description')).toHaveText(description);
    await this.expect(this.locator('image')).toBeVisible();
    await this.expect(this.locator('image')).not.toHaveJSProperty('naturalWidth', 0);
  }

  async expectCanAddToCart() {
    await this.expect(this.locator('addToCart')).toBeVisible();
  }
}
