import { Given, Then, When } from '@cucumber/cucumber';
import type { Product } from '../pages/HomePage';
import type { CustomWorld } from '../support/world';

Given('I have added products to my cart', async function (this: CustomWorld) {
  for (const { name } of this.data.get<Product[]>('products')) {
    await this.homePage.open();
    await this.homePage.openProduct(name);
    await this.productPage.addToCart();
  }
});

When('I open my cart', async function (this: CustomWorld) {
  await this.cartPage.open();
});

Then('my cart contains the expected products and total', async function (this: CustomWorld) {
  await this.cartPage.expectContents(
    this.data.get<Product[]>('products'),
    this.data.get<string>('total'),
  );
});
