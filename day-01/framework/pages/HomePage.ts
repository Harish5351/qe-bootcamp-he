import type { Page } from '@playwright/test';
import { storePagePaths } from '../config/storePages';
import locators from '../locators/home.json';
import { BasePage } from './BasePage';

export interface Product {
  name: string;
  price: string;
}

export class HomePage extends BasePage<keyof typeof locators> {
  constructor(page: Page) {
    super(page, locators, storePagePaths.home);
  }

  /** Goes straight to the address of the store and waits for the products. */
  async launch() {
    await this.goto();
    // Before that, a new visitor has no ID yet, and the store would open a cart that others share.
    await this.expectOpen();
  }

  /** Opens the home page from the main menu. */
  async open() {
    await this.followLink(this.locator('homeLink'));
  }

  /** Opens a product from the list. Goes to the next page if it is not on this one. */
  async openProduct(product: string) {
    const link = this.locator('productLink', { product });
    await this.expectOpen();
    if ((await link.count()) === 0) await this.locator('nextPage').click();
    await this.followLink(link);
  }

  override async expectOpen() {
    await super.expectOpen();
    await this.expect(this.locator('productCards')).not.toHaveCount(0);
  }

  /** Checks that exactly these categories are listed, in this order, and visible. */
  async expectCategories(categories: string[]) {
    await this.expect(this.locator('categoriesHeader')).toBeVisible();
    await this.expect(this.locator('categoryLinks')).toHaveText(categories);
    for (const category of categories) {
      await this.expect(this.locator('categoryLink', { category })).toBeVisible();
    }
  }

  /** Checks that exactly these products are listed, in this order. */
  async expectProducts(products: Product[]) {
    await this.expect(this.locator('productNames')).toHaveText(products.map(({ name }) => name));
    await this.expect(this.locator('productPrices')).toHaveText(products.map(({ price }) => price));
  }

  /** Checks that no listed product has an empty detail or a broken image. */
  async expectCompleteProducts() {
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
