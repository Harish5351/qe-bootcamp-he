import { Given, Then } from '@cucumber/cucumber';
import type { Product } from '../pages/HomePage';
import type { CustomWorld } from '../support/world';

Given('I launch the store', async function (this: CustomWorld) {
  await this.homePage.open();
});

Then('the product categories are displayed', async function (this: CustomWorld) {
  await this.homePage.expectCategories(this.data.get<string[]>('categories'));
});

Then('the first page of the catalogue is displayed', async function (this: CustomWorld) {
  await this.homePage.expectProducts(this.data.get<Product[]>('products'));
});

Then(
  'every listed product has a name, price, description and image',
  async function (this: CustomWorld) {
    await this.homePage.expectCompleteProducts();
  },
);
