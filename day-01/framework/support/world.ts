import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { BrowserContext, Page } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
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

  // Used by the hooks. These stay undefined if setup fails early.
  context?: BrowserContext;
  page?: Page;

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
