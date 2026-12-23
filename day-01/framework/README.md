# Demoblaze UI test framework

UI test automation for [demoblaze.com](https://www.demoblaze.com/), built with
Playwright, Cucumber and TypeScript. Cucumber is the only test runner.
`@playwright/test` is installed only for its browser API and `expect` assertions.

## Setup

Run every command from this folder (`day-01/framework`). You need Node.js 22, 24, or 26
and later.

```sh
npm ci
npm run browsers:install
```

On Linux, install the browsers with `npx playwright install --with-deps` instead,
which also adds the system libraries they need.

Scenarios that log in need a dedicated test account on the store. Copy `.env.example`
to `.env` and enter its username and password. Git ignores `.env`. Never use a
personal account.

If Windows PowerShell says that running scripts is disabled, use `npm.cmd` in place
of `npm`.

## Run the tests

| Command | What it does |
|---|---|
| `npm test` | Runs every scenario |
| `npm run test:smoke` | Runs scenarios tagged `@smoke` |
| `npm run test:headed` | Runs every scenario with a visible browser |
| `npm run typecheck` | Checks the TypeScript code |

Add options after `--`. They work with all three test commands:

```sh
npm test -- --env stage --browser firefox --headed
npm test -- --tags "@smoke and not @wip" --retries 2
npm test -- features/home.feature
```

Scenarios tagged `@planned` still need steps, test data or both, so they fail if you run them.
Leave them out of full runs:

```sh
npm test -- --tags "not @planned"
```

## Configuration

Each option can also be set with an environment variable. The command line wins if
both are set.

| Option | Variable | Values | Default |
|---|---|---|---|
| `--env` | `TEST_ENV` | `qa`, `stage`, `prod` | `qa` |
| `--browser` | `TEST_BROWSER` | `chromium`, `firefox`, `webkit` | Set by the environment |
| `--headed`, `--headless` | `TEST_HEADLESS` | `true`, `false` | `true` |
| `--retries` | `TEST_RETRIES` | 0 or higher | `1` |

`TEST_USERNAME` and `TEST_PASSWORD` set the test account and have no option or default.
Any of these variables can also go in `.env`.

Base URLs, timeouts and default browsers are in `config/environments.ts`.

> The `qa` and `stage` URLs are placeholders. They point at the public site until
> real URLs are available.

## Results

Each environment and browser pair has its own folder, for example `reports/qa-chromium/`:

- `cucumber-report.html`: the report, with failure screenshots included
- `screenshots/`: one screenshot for each failed attempt
- `videos/`: one video for each failed attempt

A passing attempt leaves no video or screenshot. File names end in `attempt-1`,
`attempt-2` and so on, so a retry never overwrites an earlier attempt. Each run
clears the previous results for the same environment and browser.

The command exits with a failure if a scenario still fails after its retries.

## Folder structure

| Folder | Contents |
|---|---|
| `features/` | Feature files |
| `steps/` | Step definitions, which only call page objects |
| `pages/` | Page objects |
| `locators/` | One JSON file per page |
| `testdata/` | One JSON file per feature file |
| `config/` | Environments and run options |
| `support/` | World, hooks, and the locator and test data helpers |
| `scripts/` | The command line runner behind `npm test` |

## Shared steps

These steps work in every module. They are in `steps/common.steps.ts`, except the two
marked with their own file. Use them before you write a new step.

| Step | Test data it needs |
|---|---|
| `I launch the store` | None |
| `I open the {storePage} page` | `product.name` for the product page, which opens from the home page |
| `I am on the {storePage} page` | None |
| `I reload the page` | None |
| `I see the {string} message` | `messages`, with the exact text under that name |
| `I see the {string} message for every product` | `messages` and `products` |
| `I am logged in as a customer with an empty cart` (`account.steps.ts`) | None, but needs the test account |
| `I have added a product to my cart` or `I have added products to my cart` (`cart.steps.ts`) | `products` |

`{storePage}` is `home`, `product` or `cart`. To add a page, add it to `config/storePages.ts`
and to `storePages` in `support/world.ts`. The type check fails until both are done.

The feature file names a message, and the test data holds its exact text:

```gherkin
Then I see the "missing order details" message
```

```json
{ "messages": { "missing order details": "Please fill out Name and Creditcard." } }
```

A step that shows a message must save its text:
`this.messages.push(await this.productPage.addToCart())`.

## Add a new test

1. **Feature:** add a scenario to a file in `features/`, for example `features/cart.feature`.
   Start its name with "Verify". If the test case is in SpurQuality, use the same title.
2. **Test data:** add an entry to the JSON file with the same name, `testdata/cart.json`.
   Its key must match the scenario name exactly. Every scenario needs an entry, so
   use `{}` if it has no data.

   ```json
   { "Verify guest can add a phone to the cart": { "product": "Nexus 6" } }
   ```

3. **Locators:** add the page's elements to `locators/cart.json`. Use a role and name
   where possible, and CSS only when there is no better choice. Text in `{braces}` is
   filled in by the page object.

   ```json
   {
     "productLink": { "role": "link", "name": "{product}" },
     "cartRows": { "css": "#tbodyid tr" }
   }
   ```

4. **Page object:** create `pages/CartPage.ts`, extending `BasePage` as `HomePage.ts`
   does. Get elements with `this.locator('productLink', { product })` and check them
   with `this.expect(...)`, which waits automatically.
5. **World:** for a new page object, add it to `support/world.ts` next to `homePage`.
6. **Steps:** reuse the [shared steps](#shared-steps) where you can, and add the rest in
   `steps/`. Read test data with
   `this.data.get<string>('product')`.
7. Run `npm run typecheck` and `npm test`.

## CI

`.github/workflows/smoke-tests.yml`, at the top of the repository, runs the `@smoke` scenarios on every push to
`main`. To run it manually, open **Actions > Smoke tests > Run workflow** and choose
an environment and browser. The report, screenshots and videos are attached to the
run as an artifact, including when tests fail.
