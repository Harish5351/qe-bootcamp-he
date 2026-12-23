// Steps that every module can use. Look here before writing a new step.
import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { StorePageName } from '../config/storePages';
import type { CustomWorld } from '../support/world';

Given('I launch the store', async function (this: CustomWorld) {
  await this.homePage.launch();
});

// The product page opens the product in the scenario's test data.
When('I open the {storePage} page', async function (this: CustomWorld, name: StorePageName) {
  if (name === 'product') {
    await this.homePage.openProduct(this.data.get<{ name: string }>('product').name);
  } else {
    await this.storePages[name].open();
  }
});

When('I reload the page', async function (this: CustomWorld) {
  await this.currentPage.reload();
});

Then('I am on the {storePage} page', async function (this: CustomWorld, name: StorePageName) {
  await this.storePages[name].expectOpen();
});

// The exact text of each named message is under "messages" in the scenario's test data.
function messageText(world: CustomWorld, name: string) {
  const messages = world.data.get<Record<string, string>>('messages');
  if (!Object.hasOwn(messages, name)) {
    throw new Error(`Message "${name}" is missing under "messages" in the test data.`);
  }
  return messages[name];
}

Then('I see the {string} message', function (this: CustomWorld, name: string) {
  const text = messageText(this, name);
  expect(this.messages.at(-1), `The store should show the "${name}" message`).toBe(text);
});

Then('I see the {string} message for every product', function (this: CustomWorld, name: string) {
  const text = messageText(this, name);
  const products = this.data.get<unknown[]>('products');
  expect(this.messages, `The store should show the "${name}" message each time`).toEqual(
    products.map(() => text),
  );
});
