import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { BrowserContext, Page } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import type { StorePageName } from '../config/storePages';
import type { ScenarioData } from './testData';

/** State for one scenario attempt. Cucumber creates a new one each time. */
export class CustomWorld extends World {
  // Set in the Before hook, so steps can rely on them.
  data!: ScenarioData;
  homePage!: HomePage;
  productPage!: ProductPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;
  accountPage!: AccountPage;

  /** The text of every message that the store showed, oldest first. */
  readonly messages: string[] = [];

  // Used by the hooks. These stay undefined if setup fails early.
  context?: BrowserContext;
  page?: Page;

  /** The pages that steps can open by name. */
  get storePages() {
    return {
      home: this.homePage,
      product: this.productPage,
      cart: this.cartPage,
    } satisfies Record<StorePageName, unknown>;
  }

  /** The page that is open in the browser now. */
  get currentPage() {
    const open = Object.values(this.storePages).find((storePage) => storePage.isOpen());
    if (!open) throw new Error(`No page in config/storePages.ts matches ${this.page?.url()}.`);
    return open;
  }

  openPages(page: Page): void {
    this.page = page;
    this.homePage = new HomePage(page);
    this.productPage = new ProductPage(page);
    this.cartPage = new CartPage(page);
    this.checkoutPage = new CheckoutPage(page);
    this.accountPage = new AccountPage(page);
  }
}

setWorldConstructor(CustomWorld);
