import { Then, When } from '@cucumber/cucumber';
import type { ProductDetails } from '../pages/ProductPage';
import type { CustomWorld } from '../support/world';

When('I open a product', async function (this: CustomWorld) {
  await this.homePage.openProduct(this.data.get<ProductDetails>('product').name);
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
