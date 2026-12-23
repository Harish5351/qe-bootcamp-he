import { Then, When } from '@cucumber/cucumber';
import type { OrderDetails } from '../pages/CheckoutPage';
import type { Product } from '../pages/HomePage';
import type { CustomWorld } from '../support/world';

When('I place an order with all details', async function (this: CustomWorld) {
  await this.cartPage.open();
  // The store calculates the order amount while the cart loads, so wait for the full cart.
  await this.cartPage.expectContents(
    this.data.get<Product[]>('products'),
    this.data.get<string>('total'),
  );
  await this.cartPage.startOrder();
  await this.checkoutPage.purchase(this.data.get<OrderDetails>('order'));
});

Then(
  'my purchase is confirmed with the correct order details',
  async function (this: CustomWorld) {
    await this.checkoutPage.expectConfirmation(this.data.get<string[]>('confirmation'));
  },
);
