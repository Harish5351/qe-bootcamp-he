import type { Page } from '@playwright/test';
import { storePagePaths } from '../config/storePages';
import locators from '../locators/cart.json';
import { BasePage } from './BasePage';
import type { Product } from './HomePage';

export class CartPage extends BasePage<keyof typeof locators> {
  /** How many products the store returned the last time the cart loaded. */
  private loadedProducts?: number;

  constructor(page: Page) {
    super(page, locators, storePagePaths.cart);
  }

  async open() {
    await this.loadCart(() => this.followLink(this.locator('cartLink')));
  }

  /** Loads the open cart again. The Cart link does nothing while the cart is open. */
  override async reload() {
    await this.loadCart(() => super.reload());
  }

  /** Opens the cart and removes everything that is still in it from earlier runs. */
  async empty() {
    await this.open();
    while (this.loadedProducts) {
      await this.expect(this.locator('rows')).toHaveCount(this.loadedProducts);
      await this.loadCart(() => this.locator('deleteProduct').first().click());
    }
  }

  /** Removes one row of a product and waits until the cart has loaded again. */
  async remove({ name, price }: Product) {
    await this.expect(this.locator('rows')).toHaveCount(this.loadedProducts ?? 0);
    const row = this.locator('productRow', { product: name, price }).first();
    await this.loadCart(() => row.locator(this.locator('deleteProduct')).click());
  }

  async startOrder() {
    await this.locator('placeOrder').click();
  }

  /** Checks the exact contents in any order, because the store does not keep a fixed order. */
  async expectContents(products: Product[], total: string) {
    await this.expect(this.locator('rows')).toHaveCount(products.length);
    for (const { name, price } of products) {
      const copies = products.filter((product) => product.name === name).length;
      await this.expect(this.locator('productRow', { product: name, price })).toHaveCount(copies);
    }
    await this.expect(this.locator('total')).toHaveText(total);
  }

  async expectEmpty() {
    // A cart that is still loading also has no rows, so check what the store returned first.
    this.expect(this.loadedProducts, 'The store should return no products').toBe(0);
    await this.expect(this.locator('rows')).toHaveCount(0);
    await this.expect(this.locator('total')).toBeHidden();
  }

  /** Does something that loads the cart, and waits until the store has returned it. */
  private async loadCart(action: () => Promise<void>) {
    const loaded = this.page
      .waitForResponse(
        (response) =>
          response.url().endsWith('/viewcart') && response.request().method() === 'POST',
      )
      .then((response) => response.json() as Promise<{ Items: unknown[] }>);
    const [{ Items }] = await Promise.all([loaded, action()]);
    this.loadedProducts = Items.length;
  }
}
