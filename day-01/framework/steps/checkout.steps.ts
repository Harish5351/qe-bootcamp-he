import { Then, When } from '@cucumber/cucumber';
import type { OrderDetails } from '../pages/CheckoutPage';
import type { Product } from '../pages/HomePage';
import type { CustomWorld } from '../support/world';

async function startOrder(this: CustomWorld) {
  const total = this.data.get<string>('total');
  await this.cartPage.open();
  // The store calculates the order amount while the cart loads, so wait for the full cart.
  await this.cartPage.expectContents(this.data.get<Product[]>('products'), total);
  await this.cartPage.startOrder();
  await this.checkoutPage.expectTotal(total);
}

When('I start an order', startOrder);

When('I place an order with all details', async function (this: CustomWorld) {
  await startOrder.call(this);
  await this.checkoutPage.purchase(this.data.get<OrderDetails>('order'));
});

// The test data of each scenario holds only the details that are filled in.
When(
  /^I place an order without (?:name|credit card|name and credit card)$/,
  async function (this: CustomWorld) {
    await startOrder.call(this);
    const details = this.data.get<Partial<OrderDetails>>('order');
    this.messages.push(await this.checkoutPage.purchaseRejected(details));
  },
);

When('I add the missing details and buy', async function (this: CustomWorld) {
  await this.checkoutPage.purchase(this.data.get<Partial<OrderDetails>>('missingDetails'));
});

When('I close the order form', async function (this: CustomWorld) {
  await this.checkoutPage.closeForm();
});

When('I close the purchase confirmation', async function (this: CustomWorld) {
  await this.checkoutPage.closeConfirmation();
});

Then('the order form shows my cart total', async function (this: CustomWorld) {
  await this.checkoutPage.expectTotal(this.data.get<string>('total'));
});

Then('the order form asks for my buyer and card details', async function (this: CustomWorld) {
  await this.checkoutPage.expectFields(this.data.get<string[]>('fields'));
});

Then('no purchase is confirmed', async function (this: CustomWorld) {
  await this.checkoutPage.expectNoConfirmation();
});

Then(
  'my purchase is confirmed with the correct order details',
  async function (this: CustomWorld) {
    await this.checkoutPage.expectConfirmation(this.data.get<string[]>('confirmation'));
  },
);
