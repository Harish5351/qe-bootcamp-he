import { Given, Then, When } from '@cucumber/cucumber';
import type { Product } from '../pages/HomePage';
import type { CustomWorld } from '../support/world';

// The test data decides which products are added, and how many.
async function addProducts(this: CustomWorld) {
  for (const { name } of this.data.get<Product[]>('products')) {
    await this.homePage.launch();
    await this.homePage.openProduct(name);
    this.messages.push(await this.productPage.addToCart());
  }
}

Given('I have added (a )product(s) to my cart', addProducts);
When('I add products to my cart', addProducts);

When('I remove a product from my cart', async function (this: CustomWorld) {
  await this.cartPage.remove(this.data.get<Product>('removed'));
});

Then('my cart contains the expected products and total', async function (this: CustomWorld) {
  await this.cartPage.expectContents(
    this.data.get<Product[]>('products'),
    this.data.get<string>('total'),
  );
});

Then('my cart contains the remaining products and total', async function (this: CustomWorld) {
  const { products, total } = this.data.get<{ products: Product[]; total: string }>('remaining');
  await this.cartPage.expectContents(products, total);
});

Then('my cart is empty', async function (this: CustomWorld) {
  await this.cartPage.expectEmpty();
});
