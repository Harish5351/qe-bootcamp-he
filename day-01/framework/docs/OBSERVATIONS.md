# Observations: suspected defects in Product Store (demoblaze.com)

| | |
|---|---|
| Date | 23 December 2026 |
| Seen in | Chromium, through Playwright MCP |
| Status | Suspected. The business needs to confirm which are defects |

There are 16 entries. The severity levels are defined in [TEST_PLAN.md](TEST_PLAN.md).

| ID | Module | Summary | Suggested severity |
|---|---|---|---|
| [OBS-001](#obs-001) | Home | Previous moves the list by one product instead of one page | Medium |
| [OBS-002](#obs-002) | Home | Next ignores the chosen category | Medium |
| [OBS-003](#obs-003) | Product | Product images on later pages do not open the product | Medium |
| [OBS-004](#obs-004) | Product | An unknown product shows "undefined" and can still be added | Medium |
| [OBS-005](#obs-005) | Checkout | The confirmation shows the previous month | Medium |
| [OBS-006](#obs-006) | Checkout | An order with an empty cart is confirmed | High |
| [OBS-007](#obs-007) | Checkout | Invalid card, expiry date and name are accepted | High |
| [OBS-008](#obs-008) | Contact | Empty messages and invalid emails are accepted | Medium |
| [OBS-009](#obs-009) | Contact | Messages are not sent anywhere | High |
| [OBS-010](#obs-010) | Checkout | Order details do not appear to be sent to the store | High |
| [OBS-011](#obs-011) | Checkout | The confirmation shows the full card number | High |
| [OBS-012](#obs-012) | Account | Pressing Enter does not submit the log in form | Low |
| [OBS-013](#obs-013) | Cross-cutting | Images and form fields have no description for screen readers | Medium |
| [OBS-014](#obs-014) | Account | Sign up keeps the password after it is closed | Low |
| [OBS-015](#obs-015) | Cross-cutting | Messages contain spelling and wording errors | Low |
| [OBS-016](#obs-016) | Home | The banner area is blank on a phone screen | Low |

## Home

### OBS-001
**Previous moves the list by one product instead of one page** (Medium)

- **Steps:** 1. Open the store. 2. Choose Next. 3. Choose Previous.
- **Expected:** The first page is shown again, starting with Samsung galaxy s6.
- **Actual:** The list starts with Nokia lumia 1520 and ends with Apple monitor 24. Samsung galaxy s6 is missing. The same happens when Previous is chosen on the first page, where it should not be offered.

### OBS-002
**Next ignores the chosen category** (Medium)

- **Steps:** 1. Open the store. 2. Choose Monitors. 3. Choose Next.
- **Expected:** Next is not offered, because there are only 2 monitors.
- **Actual:** Laptops and monitors from the full catalogue are listed.

### OBS-016
**The banner area is blank on a phone screen** (Low)

- **Steps:** 1. Set the screen to 375 x 740. 2. Open the store.
- **Expected:** The banner is shown, or the space is removed.
- **Actual:** A large empty area is shown under the menu. Seen once, in one screenshot, so confirm it on a real phone.

## Product

### OBS-003
**Product images on later pages do not open the product** (Medium)

- **Steps:** 1. Open the store. 2. Choose Next. 3. Choose the image of Apple monitor 24.
- **Expected:** The product page opens, as it does from the first page.
- **Actual:** The shopper stays on the home page. The product name does open the page.

### OBS-004
**An unknown product shows "undefined" and can still be added** (Medium)

- **Steps:** 1. Open `prod.html?idp_=99999`. 2. Open `prod.html?idp_=abc`.
- **Expected:** A clear message says that the product does not exist.
- **Actual:** The first address shows "undefined" as the name and description and "$undefined" as the price, and offers Add to cart. The second shows an empty page. Adding the unknown product was not tried.

## Checkout

### OBS-005
**The confirmation shows the previous month** (Medium)

- **Steps:** 1. Add a product to the cart. 2. Place an order. 3. Read the date in the confirmation.
- **Expected:** 23/12/2026, the day of the test.
- **Actual:** 23/11/2026. The page code counts months from 0, so an order in January would show month 0.

### OBS-006
**An order with an empty cart is confirmed** (High)

- **Steps:** 1. Open the cart while it is empty. 2. Choose Place Order. 3. Enter a name and card. 4. Choose Purchase.
- **Expected:** The order is refused, because there is nothing to buy.
- **Actual:** "Thank you for your purchase!" is shown with "Amount: 0 USD". The call that clears the cart was blocked during this check, to avoid sending another order to the shared site. The confirmation is created in the browser and does not wait for that call.

### OBS-007
**Invalid card, expiry date and name are accepted** (High)

- **Steps:** 1. Start an order. 2. Enter one space as the name, "not-a-card" as the card, 99 as the month and 1900 as the year. 3. Choose Purchase.
- **Expected:** The order is refused, with a message about each problem.
- **Actual:** The order is confirmed and shows "Card Number: not-a-card" and an empty name. Checked together with OBS-006.

### OBS-010
**Order details do not appear to be sent to the store** (High)

- **Steps:** 1. Place an order. 2. Review the page code that handles Purchase.
- **Expected:** The order is sent to the store and gets an ID from it.
- **Actual:** The code creates a random ID in the browser and only asks the store to clear the cart. This comes from reading the code, not from the store's systems. It may be intended for a demo site.

### OBS-011
**The confirmation shows the full card number** (High)

- **Steps:** 1. Place an order with the made-up card 0000 0000 0000 0000. 2. Read the confirmation.
- **Expected:** Only the last digits are shown.
- **Actual:** The full number is shown.

## Contact

### OBS-008
**Empty messages and invalid emails are accepted** (Medium)

- **Steps:** 1. Open Contact. 2. Leave everything empty, or enter "not-an-email" as the email. 3. Choose Send message.
- **Expected:** A message asks for the missing or correct details.
- **Actual:** "Thanks for the message!!" is shown in both cases.

### OBS-009
**Messages are not sent anywhere** (High)

- **Steps:** 1. Open Contact. 2. Enter a valid email, name and message. 3. Choose Send message while watching the network traffic.
- **Expected:** The message is sent to the store.
- **Actual:** The visitor is thanked, but no request with the message is sent. The page code clears the form and shows the thank-you text.

## Account

### OBS-012
**Pressing Enter does not submit the log in form** (Low)

- **Steps:** 1. Open Log in. 2. Enter a username and password. 3. Press Enter.
- **Expected:** The form is submitted.
- **Actual:** Nothing happens. The Log in button must be used.

### OBS-014
**Sign up keeps the password after it is closed** (Low)

- **Steps:** 1. Open Sign up. 2. Enter a username and password. 3. Choose Close. 4. Open Sign up again.
- **Expected:** The fields are empty.
- **Actual:** Both values are still there until the page is reloaded.

## Cross-cutting

### OBS-013
**Images and form fields have no description for screen readers** (Medium)

- **Steps:** 1. Open the store. 2. Check the product images. 3. Check the fields in Log in and Contact.
- **Expected:** Every image and field has a description.
- **Actual:** All 9 product images on the first page have an empty description. The username and password in Log in, and the email in Contact, are not linked to their labels.

### OBS-015
**Messages contain spelling and wording errors** (Low)

- **Steps:** Trigger the messages below.
- **Expected:** Correct and consistent wording.
- **Actual:**
  - "This user already exist." should be "This user already exists."
  - "Please fill out Name and Creditcard." should say "credit card".
  - "Thanks for the message!!" has two exclamation marks.
  - Guests see "Product added", while customers see "Product added." with a full stop.

## What the exploration left behind

Everything used made-up data.

- One account was created.
- Three purchases were submitted to the site: one by the test account, and two as a guest with an empty cart. The two guest purchases came from a script that stopped partway, so their confirmations were not recorded. A fourth was kept from reaching the site.
- Contact messages were submitted three times. None left the browser (see OBS-009).
