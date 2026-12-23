import type { Page } from '@playwright/test';
import locators from '../locators/home.json';
import { BasePage } from './BasePage';

export interface Product {
  name: string;
  price: string;
}

export class HomePage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators);
  }

  async open(): Promise<void> {
    await this.goto();
  }

  async openProduct(product: string): Promise<void> {
    await this.followLink(this.locator('productLink', { product }));
  }

  /** Checks that exactly these categories are listed, in this order, and visible. */
  async expectCategories(categories: string[]): Promise<void> {
    await this.expect(this.locator('categoriesHeader')).toBeVisible();
    await this.expect(this.locator('categoryLinks')).toHaveText(categories);
    for (const category of categories) {
      await this.expect(this.locator('categoryLink', { category })).toBeVisible();
    }
  }

  /** Checks that exactly these products are listed, in this order. */
  async expectProducts(products: Product[]): Promise<void> {
    await this.expect(this.locator('productNames')).toHaveText(products.map(({ name }) => name));
    await this.expect(this.locator('productPrices')).toHaveText(products.map(({ price }) => price));
  }

  /** Checks that no listed product has an empty detail or a broken image. */
  async expectCompleteProducts(): Promise<void> {
    await this.expect(this.locator('productCards')).not.toHaveCount(0);
    const count = await this.locator('productCards').count();

    for (const detail of ['productNames', 'productPrices', 'productDescriptions'] as const) {
      await this.expect(this.locator(detail)).toHaveText(Array<RegExp>(count).fill(/\S/));
    }

    await this.expect(this.locator('productImages')).toHaveCount(count);
    for (const image of await this.locator('productImages').all()) {
      await this.expect(image).toBeVisible();
      await this.expect(image).not.toHaveJSProperty('naturalWidth', 0);
    }
  }
}
