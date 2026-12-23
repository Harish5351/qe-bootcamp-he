# Business requirements: Product Store (demoblaze.com)

| | |
|---|---|
| Date | 23 December 2026 |
| Status | Draft, for the business to confirm |
| Source | The live site at https://www.demoblaze.com/ |

**This document is derived from the live site, not from the business.** It describes what the site does today and what a store like this would normally need. Each requirement has a basis:

- **Observed:** seen working on the live site.
- **Assumed:** a reasonable expectation that the site does not meet, or that was not tested. The business needs to confirm it.

Behaviour that looks like a defect is not written up as a requirement. It is listed in [OBSERVATIONS.md](OBSERVATIONS.md).

## 1. Purpose

Product Store is an online shop for phones, laptops and monitors. This document gives the team a shared basis for testing it and for agreeing how it should behave.

## 2. Scope

**In scope**

- Home page, categories, product list, paging and promotion banner
- Product pages and adding to the cart
- Viewing the cart and removing products
- Placing an order and the purchase confirmation
- Sign up, log in and log out
- Contact and About us

**Out of scope**

- Real payments, delivery, refunds and order tracking
- Store administration, stock and price management
- Emails to customers
- The internal services behind the site
- Load, security and penetration testing

The site has no search, product quantity, password reset or order history. They are not treated as requirements. See the open questions.

## 3. User roles

| Role | Description |
|---|---|
| Guest | Browses, uses a cart, places orders and sends messages without an account |
| Customer | Has an account. Can do everything a guest can, and keeps their cart between visits |
| Store owner | Confirms these requirements and receives orders and messages. Has no screens on this site |

## 4. Business requirements

| ID | Requirement | Priority | Basis | Acceptance criteria | Functional requirements |
|---|---|---|---|---|---|
| BR-001 | Shoppers can find products they are interested in | High | Observed | A shopper can reach any of the 15 products from the home page by category or by paging | FR-001 to FR-006, FR-027 |
| BR-002 | Shoppers can review a product before buying it | High | Observed | Every listed product has a page with its name, price, description and image | FR-007, FR-008 |
| BR-003 | Shoppers can collect products in a cart | High | Observed | Products can be added and removed, and the total always matches the products in the cart | FR-009 to FR-012 |
| BR-004 | Shoppers can place an order and receive a confirmation | High | Observed | A shopper with products in the cart can complete an order and sees its ID and amount | FR-013 to FR-018 |
| BR-005 | Customers can have a personal account | High | Observed | A visitor can create an account, log in to it and log out | FR-019 to FR-023, FR-028, FR-029 |
| BR-006 | Visitors can contact the store and learn about it | Medium | Observed | A visitor can send a message and watch the company video | FR-024 to FR-026 |

## 5. Functional requirements

### Home and catalogue

| ID | Requirement | Priority | Basis | Acceptance criteria |
|---|---|---|---|---|
| FR-001 | The home page shows the product categories | High | Observed | Phones, Laptops and Monitors are shown, in this order, under the heading CATEGORIES |
| FR-002 | The home page lists products | High | Observed | The first page lists 9 products, each with a name, a price in dollars, a description and an image |
| FR-003 | Shoppers can filter products by category | High | Observed | Phones lists 7 products, Laptops 6 and Monitors 2. Choosing the CATEGORIES heading shows the full list again |
| FR-004 | Shoppers can move to the next page of products | Medium | Observed | From the first page, Next lists the other 6 products. Next is then no longer offered |
| FR-005 | Paging keeps the shopper's place and category | Medium | Assumed | Previous returns to the products seen before. The first page has no previous page. Paging in a category lists only that category |
| FR-006 | A promotion banner shows featured products | Low | Observed | The banner has 3 slides. It moves by itself, and shoppers can move it with the arrows and indicators |
| FR-027 | Every page offers the main menu | Medium | Observed | The menu offers Home, Contact, About us and Cart. Guests also see Log in and Sign up. Customers see Log out and their username instead |

### Product

| ID | Requirement | Priority | Basis | Acceptance criteria |
|---|---|---|---|---|
| FR-007 | Each product has its own page | High | Observed | The page shows the name, image, description and price with "*includes tax", and offers Add to cart |
| FR-008 | Unknown products are handled clearly | Medium | Assumed | An address for a product that does not exist shows a clear message, and nothing can be added to the cart |
| FR-009 | Shoppers can add a product to the cart | High | Observed | A guest sees "Product added". A customer sees "Product added." The product is then in the cart |

### Cart

| ID | Requirement | Priority | Basis | Acceptance criteria |
|---|---|---|---|---|
| FR-010 | The cart shows its products and total | High | Observed | Each product has a row with its image, name and price. A product added twice has two rows. The total is the sum of the prices. An empty cart shows no rows and no amount |
| FR-011 | Shoppers can remove a product | High | Observed | Only the chosen row is removed, and the total is updated |
| FR-012 | The cart is kept for its owner | Medium | Observed | The cart survives a page reload. A customer's cart is still there after logging out and in again, and is not visible to a guest |

### Checkout

| ID | Requirement | Priority | Basis | Acceptance criteria |
|---|---|---|---|---|
| FR-013 | Shoppers can start an order from the cart | High | Observed | The order form shows the cart total and asks for name, country, city, credit card, month and year |
| FR-014 | Name and credit card are required | High | Observed | If either is empty, "Please fill out Name and Creditcard." is shown and no order is placed. The other details are optional |
| FR-015 | A completed order is confirmed | High | Observed | "Thank you for your purchase!" is shown with an ID, amount, card number and name. The amount equals the cart total. Choosing OK opens the home page, and the cart is empty |
| FR-016 | The confirmation shows the correct date | Medium | Assumed | The date equals the day on which the order was placed |
| FR-017 | An order needs at least one product | High | Assumed | With an empty cart, a message is shown and no order is placed |
| FR-018 | Order details are checked before the order is accepted | High | Assumed | A card number that is not a number, an impossible or past expiry date, or a name made only of spaces is rejected with a message that names the problem |

### Account

| ID | Requirement | Priority | Basis | Acceptance criteria |
|---|---|---|---|---|
| FR-019 | Visitors can create an account | High | Observed | A new username and a password give "Sign up successful." The visitor then logs in separately |
| FR-020 | Invalid sign ups are rejected | High | Observed | A missing username or password gives "Please fill out Username and Password." A username that is taken gives "This user already exist." |
| FR-021 | Customers can log in | High | Observed | The correct details log the customer in and show "Welcome" with the username. The customer stays logged in after a page reload |
| FR-022 | Invalid log ins are rejected | High | Observed | Missing details give "Please fill out Username and Password." An unknown username gives "User does not exist." A wrong password gives "Wrong password." Both fields are case sensitive |
| FR-023 | Customers can log out | High | Observed | The home page opens, and Log in and Sign up are offered again |
| FR-028 | Forms can be closed without submitting | Medium | Observed | Closing a form changes nothing. Observed for sign up and assumed for the other forms |
| FR-029 | Passwords meet a minimum standard | Medium | Assumed | To be defined by the business. No rule was seen on the site |

### Contact and About us

| ID | Requirement | Priority | Basis | Acceptance criteria |
|---|---|---|---|---|
| FR-024 | Visitors can fill in and send a message | Medium | Observed | The form asks for an email, name and message. Sending it shows "Thanks for the message!!" |
| FR-025 | Messages are checked and reach the store | High | Assumed | An empty message or invalid email is rejected with a message. A valid message reaches the store unchanged |
| FR-026 | Visitors can watch a company video | Low | Observed | About us opens a video. It plays, and stops when About us is closed |

## 6. Main user flows

1. **Buy as a guest:** open the store, choose a category, open a product, add it to the cart, open the cart, place the order, enter the details, and see the confirmation.
2. **Buy as a customer:** log in, then follow the same steps. The cart is kept if the customer leaves and returns later.
3. **Create an account:** open Sign up, enter a username and password, see "Sign up successful.", then log in.
4. **Change the cart:** open the cart, remove a product, and check the new total.
5. **Contact the store:** open Contact, enter an email, name and message, send it, and see the thank-you message.

The purchase confirmation was recorded for a customer during exploration, and later for a guest by the automated scenario for TC-029.

## 7. Non-functional requirements

All of these are assumed. The targets are proposals.

| ID | Requirement | Priority | Basis | Acceptance criteria |
|---|---|---|---|---|
| NFR-001 | The store works in the main browsers | High | Assumed | The main flows give the same results in Chromium, Firefox and WebKit |
| NFR-002 | The store works on phones | Medium | Assumed | The main flows can be completed on a screen 375 pixels wide without sideways scrolling |
| NFR-003 | The product list appears quickly | Medium | Assumed | The median of 5 loads is 3 seconds or less on a normal broadband connection. One load took about 2 seconds during exploration |
| NFR-004 | The store is accessible | Medium | Assumed | The main flows meet WCAG 2.2 level AA |
| NFR-005 | Personal and card data is protected | High | Assumed | A security review finds no high-risk issue. Full card numbers are never shown |
| NFR-006 | The store is available when shoppers need it | Medium | Assumed | The target is to be agreed with the business |

## 8. Assumptions

- The catalogue is stable: 15 products in 3 categories, at the prices seen on 23 December 2026.
- No real payment is taken and nothing is delivered.
- Prices are in US dollars and include tax, as the site states.
- The QA and stage environments will behave like the public site. Today both addresses point at it.

## 9. Constraints

- The site is a shared public demo. Its data can be changed or reset by others at any time.
- Only made-up data may be used, including card details.
- There is no access to the store's internal systems, so stored orders and messages cannot be checked.

## 10. Risks

| Risk | Impact | Response |
|---|---|---|
| Requirements are derived from the site and may not match what the business wants | High | The business reviews the assumed requirements and open questions first |
| Other users change shared data | Medium | Each test creates what it needs and does not rely on earlier tests |
| The site is changed or unavailable without notice | Medium | Recheck the observed behaviour before each regression cycle |
| Orders and messages may not reach the store (OBS-009, OBS-010) | High | The business confirms what should happen after a purchase and a message |

## 11. Open questions for the business

1. Should an order with an empty cart be refused? (FR-017)
2. Which rules apply to the card number, expiry date and name? (FR-018)
3. Should the confirmation show the full card number, or only the last digits? (NFR-005)
4. Are orders and contact messages meant to be stored or sent to anyone? (FR-015, FR-025)
5. Should paging stay within the chosen category, and should Previous be hidden on the first page? (FR-005)
6. Which rules apply to usernames and passwords? (FR-029)
7. What should a shopper see for a product that does not exist? (FR-008)
8. Should a guest's cart move to their account when they log in? This was not tested.
9. Should adding the same product twice give two rows, as today, or one row with a quantity? (FR-010)
10. Are search, password reset, product quantity and order history planned?
11. Are the proposed targets for browsers, phones, speed, accessibility and availability correct? (NFR-001 to NFR-006)
