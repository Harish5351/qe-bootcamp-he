import { Then, When } from '@cucumber/cucumber';
import type { ProductDetails } from '../pages/ProductPage';
import type { CustomWorld } from '../support/world';

When('I add the product to my cart', async function (this: CustomWorld) {
  this.messages.push(await this.productPage.addToCart());
});

Then(
  'the product name, price, description and image are displayed',
  async function (this: CustomWorld) {
    await this.productPage.expectDetails(this.data.get<ProductDetails>('product'));
  },
);

Then('I can add the product to my cart', async function (this: CustomWorld) {
  await this.productPage.expectCanAddToCart();
});
