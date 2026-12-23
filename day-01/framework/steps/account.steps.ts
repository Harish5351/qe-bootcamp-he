import { Then, When } from '@cucumber/cucumber';
import { testAccount } from '../config';
import type { CustomWorld } from '../support/world';

When('I log in with my account', async function (this: CustomWorld) {
  const { username, password } = testAccount();
  await this.accountPage.logIn(username, password);
});

Then('I am welcomed by my username', async function (this: CustomWorld) {
  await this.accountPage.expectWelcome(testAccount().username);
});

Then('I am offered the choice to log out', async function (this: CustomWorld) {
  await this.accountPage.expectLogOutOffered();
});
