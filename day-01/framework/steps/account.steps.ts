import { Given, Then, When } from '@cucumber/cucumber';
import { testAccount } from '../config';
import type { CustomWorld } from '../support/world';

Given('I am logged in as a customer with an empty cart', async function (this: CustomWorld) {
  const { username, password } = testAccount();
  await this.homePage.launch();
  await this.accountPage.logIn(username, password);
  await this.accountPage.expectWelcome(username);
  await this.cartPage.empty();
});

When('I log in with my account', async function (this: CustomWorld) {
  const { username, password } = testAccount();
  await this.accountPage.logIn(username, password);
});

When('I log out', async function (this: CustomWorld) {
  await this.accountPage.logOut();
});

Then('I am welcomed by my username', async function (this: CustomWorld) {
  await this.accountPage.expectWelcome(testAccount().username);
});

Then('I am offered the choice to log out', async function (this: CustomWorld) {
  await this.accountPage.expectLogOutOffered();
});
