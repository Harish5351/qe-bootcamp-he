# Test cases: Product Store (demoblaze.com)

| | |
|---|---|
| Date | 23 December 2026 |
| Requirements | [BRD.md](BRD.md) |
| Approach | [TEST_PLAN.md](TEST_PLAN.md) |

There are 59 test cases: 38 to automate and 21 to run by hand.

- Cases that check a confirmed or likely rule the site breaks today are marked **No** in the Automate column. The reason names the entry in [OBSERVATIONS.md](OBSERVATIONS.md).
- All test data is made up. Never enter real personal or card details.
- Cases that need an account use a dedicated test account, set up as described in the test plan.

## Home

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-001 | FR-001 | Home | Verify product categories are displayed | None | 1. Open the store | Phones, Laptops, Monitors | The three categories are listed in this order | High | Positive | Yes | Already automated as the @smoke scenario |
| TC-002 | FR-002 | Home | Verify first page of the catalogue lists products with prices | None | 1. Open the store<br>2. Review the product list | First 9 products, from Samsung galaxy s6 ($360) to Sony vaio i7 ($790) | 9 products are listed, each with a name, price, description and image | High | Positive | Yes | Stable result that protects a main flow |
| TC-003 | FR-003 | Home | Verify shoppers can filter products by category | None | 1. Open the store<br>2. Choose a category<br>3. Repeat for each category | Phones: 7 products. Laptops: 6. Monitors: 2 | Only the products of the chosen category are listed | High | Positive | Yes | One scenario outline covers all three categories |
| TC-004 | FR-003 | Home | Verify clearing the category filter shows the full catalogue | A category is chosen | 1. Choose Monitors<br>2. Choose the CATEGORIES heading | Monitors | The first page of the full catalogue is listed again | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-005 | FR-004 | Home | Verify next page shows the remaining products | None | 1. Open the store<br>2. Go to the next page | 6 products, from Apple monitor 24 to MacBook Pro | The other 6 products are listed and there is no further next page | Medium | Positive | Yes | Stable result that protects a main flow |
| TC-006 | FR-005 | Home | Verify previous page returns to the products seen before | None | 1. Open the store<br>2. Go to the next page<br>3. Go to the previous page | First 9 products | The first page is listed again, starting with Samsung galaxy s6 | Medium | Positive | No | Fails today because of OBS-001. Automate once the business confirms the rule and it is fixed |
| TC-007 | FR-005 | Home | Verify first page has no previous page | None | 1. Open the store<br>2. Choose Previous | First 9 products | The product list does not change | Medium | Edge | No | Fails today because of OBS-001. Automate once the business confirms the rule and it is fixed |
| TC-008 | FR-005 | Home | Verify paging stays within the chosen category | None | 1. Open the store<br>2. Choose Monitors<br>3. Choose Next | Monitors | Only monitors are ever listed | Medium | Edge | No | Fails today because of OBS-002. Automate once the business confirms the rule and it is fixed |
| TC-009 | FR-006 | Home | Verify promotion banner can be moved forward and back | None | 1. Open the store<br>2. Choose the next arrow<br>3. Choose the previous arrow<br>4. Choose the third indicator | 3 slides | The matching slide is shown each time | Low | Positive | No | Low value, and the banner also moves by itself, so results depend on timing |
| TC-010 | FR-006 | Home | Verify promotion banner moves by itself | None | 1. Open the store<br>2. Wait without touching the banner | 3 slides | Another slide is shown within about 7 seconds | Low | Positive | No | Depends on timing. Quick to check by eye |
| TC-011 | FR-027 | Home | Verify shoppers can return to the home page from a product | A product page is open | 1. Choose Home in the menu | Any product | The home page opens with the product list | Medium | Positive | Yes | Stable result that protects a main flow |
| TC-012 | FR-027 | Home | Verify guests are offered log in and sign up | Not logged in | 1. Open the store<br>2. Review the menu | None | Home, Contact, About us, Cart, Log in and Sign up are shown. Log out is not | Medium | Positive | Yes | Stable result that protects a main flow |

## Product

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-013 | FR-007 | Product | Verify product page shows the product information | None | 1. Open the store<br>2. Open a product | Samsung galaxy s6, $360 | The name, price with "*includes tax", description, image and Add to cart are shown | High | Positive | Yes | Stable result that protects a main flow |
| TC-014 | FR-007 | Product | Verify product from the second page of the catalogue can be opened | None | 1. Open the store<br>2. Go to the next page<br>3. Open a product by its name | MacBook air | The page of the chosen product opens | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-015 | FR-007 | Product | Verify product image on the second page opens the product | None | 1. Open the store<br>2. Go to the next page<br>3. Choose a product image | Apple monitor 24 | The page of the chosen product opens | Medium | Edge | No | Fails today because of OBS-003. Automate once the business confirms the rule and it is fixed |
| TC-016 | FR-008 | Product | Verify unknown product is handled clearly | None | 1. Open a product address with an unknown ID<br>2. Repeat with an ID that is not a number | 99999, abc | A clear "not found" message is shown and nothing can be bought | Medium | Negative | No | Fails today because of OBS-004. Automate once the business confirms the rule and it is fixed |
| TC-017 | FR-009 | Product | Verify guest can add a product to the cart | Not logged in | 1. Open a product<br>2. Add it to the cart<br>3. Open the cart | Samsung galaxy s6 (360) | The message "Product added" is shown, and the cart lists the product with a total of 360 | High | Positive | Yes | Stable result that protects a main flow |
| TC-018 | FR-009 | Product | Verify customer can add a product to the cart | Logged in | 1. Open a product<br>2. Add it to the cart<br>3. Open the cart | Nexus 6 (650) | The message "Product added." is shown, and the cart lists the product with a total of 650 | High | Positive | Yes | Stable result that protects a main flow |

## Cart

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-019 | FR-010 | Cart | Verify cart lists the added products and their total | Empty cart | 1. Add two different products<br>2. Open the cart | Nexus 6 (650), Apple monitor 24 (400) | Both products are listed with their prices. The total is 1050 | High | Positive | Yes | Stable result that protects a main flow |
| TC-020 | FR-010 | Cart | Verify guest can add the same product to the cart twice | Empty cart | 1. Add the same product twice<br>2. Open the cart | Samsung galaxy s6 (360), twice | The product has two rows and the total is 720 | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-021 | FR-010 | Cart | Verify empty cart shows no products and no total | Empty cart | 1. Open the cart | None | No products and no total amount are shown | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-022 | FR-011 | Cart | Verify removing a product updates the total | Two products in the cart | 1. Open the cart<br>2. Remove one product | Samsung galaxy s6 (360), twice | One product remains and the total is 360 | High | Positive | Yes | Stable result that protects a main flow |
| TC-023 | FR-011 | Cart | Verify removing the last product empties the cart | One product in the cart | 1. Open the cart<br>2. Remove the product | Samsung galaxy s6 | The cart is empty and shows no total amount | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-024 | FR-012 | Cart | Verify cart is kept after reloading the page | One product in the cart | 1. Open the cart<br>2. Reload the page | Samsung galaxy s6 (360) | The same product and total are shown | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-025 | FR-012 | Cart | Verify customer cart is kept after logging out and in again | Logged in, one product in the cart | 1. Log out<br>2. Log in again<br>3. Open the cart | Nexus 6 (650) | The same product and total are shown | High | Positive | Yes | Stable result that protects a main flow |
| TC-026 | FR-012 | Cart | Verify customer cart is hidden after logging out | Logged in, one product in the cart | 1. Log out<br>2. Open the cart | Nexus 6 | The cart is empty | High | Negative | Yes | Protects customer privacy |

## Checkout

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-027 | FR-013 | Checkout | Verify order form shows the cart total and asks for order details | Products in the cart | 1. Open the cart<br>2. Start an order | Nexus 6 (650), Apple monitor 24 (400) | The form shows "Total: 1050" and asks for name, country, city, credit card, month and year | High | Positive | Yes | Stable result that protects a main flow |
| TC-028 | FR-015 | Checkout | Verify customer can place an order with all details | Logged in, products in the cart | 1. Open the cart<br>2. Start an order<br>3. Enter all order details<br>4. Confirm the purchase | Made-up buyer, card 0000 0000 0000 0000 | "Thank you for your purchase!" is shown with an order ID and the correct amount, card number and name | High | Positive | Yes | Most important business flow |
| TC-029 | FR-015 | Checkout | Verify guest can place an order with all details | Not logged in, products in the cart | 1. Open the cart<br>2. Start an order<br>3. Enter all order details<br>4. Confirm the purchase | Made-up buyer, card 0000 0000 0000 0000 | The same confirmation is shown as for a customer | High | Positive | Yes | Main flow. The automated scenario confirms that guests see the same confirmation |
| TC-030 | FR-015 | Checkout | Verify cart is empty after a logged in customer completes an order | Logged in, products in the cart | 1. Place an order<br>2. Close the confirmation<br>3. Open the cart | Made-up buyer | The home page opens after the confirmation, and the cart is empty | High | Positive | Yes | Stable result that protects a main flow |
| TC-031 | FR-014 | Checkout | Verify order is rejected when required details are missing | A product in the cart | 1. Start an order<br>2. Leave out the name, the credit card or both<br>3. Confirm the purchase<br>4. Close the form and reload the cart | Made-up buyer | "Please fill out Name and Creditcard." is shown, no order is confirmed and the cart does not change | High | Negative | Yes | One scenario outline covers the three combinations |
| TC-032 | FR-014 | Checkout | Verify guest can order with only name and card after a rejected attempt | A product in the cart | 1. Start an order<br>2. Enter only the name and confirm the purchase<br>3. Add the credit card and confirm again | Made-up buyer | The first attempt is rejected and the second is confirmed | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-033 | FR-016 | Checkout | Verify confirmation shows the date of the order | Products in the cart | 1. Place an order<br>2. Compare the date with today | Today's date | The confirmation shows today's date | Medium | Positive | No | Fails today because of OBS-005. Automate once the business confirms the rule and it is fixed |
| TC-034 | FR-017 | Checkout | Verify order with an empty cart is rejected | Empty cart | 1. Open the cart<br>2. Start an order<br>3. Enter all order details<br>4. Confirm the purchase | Made-up buyer | A message says the cart is empty and no order is confirmed | High | Negative | No | Fails today because of OBS-006. Automate once the business confirms the rule and it is fixed |
| TC-035 | FR-018 | Checkout | Verify order with an invalid card or expiry date is rejected | A product in the cart | 1. Start an order<br>2. Enter an invalid card, month or year<br>3. Confirm the purchase | Card "not-a-card", month 99, year 1900 | A message names the invalid detail and no order is confirmed | High | Negative | No | Fails today because of OBS-007. Automate once the business confirms the rule and it is fixed |
| TC-036 | FR-018 | Checkout | Verify order with a name made only of spaces is rejected | A product in the cart | 1. Start an order<br>2. Enter one space as the name and a made-up card<br>3. Confirm the purchase | Name " " | A message asks for a name and no order is confirmed | Medium | Edge | No | Fails today because of OBS-007. Automate once the business confirms the rule and it is fixed |
| TC-037 | FR-028 | Checkout | Verify order form can be closed without buying | A product in the cart | 1. Start an order<br>2. Close the form<br>3. Review the cart | Samsung galaxy s6 | No order is placed and the cart does not change | Medium | Edge | No | Not seen during exploration. Confirm by hand, then automate |

## Account

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-038 | FR-019 | Account | Verify visitor can sign up | Not logged in | 1. Open sign up<br>2. Enter a new username and a password<br>3. Submit | Unique made-up username for each run | "Sign up successful." is shown, and the visitor is not logged in yet | High | Positive | Yes | Main flow. Creates one account per run, so run it only in regression |
| TC-039 | FR-020 | Account | Verify sign up is rejected when details are missing | Not logged in | 1. Open sign up<br>2. Leave out the username, the password or both<br>3. Submit | Made-up username and password | "Please fill out Username and Password." is shown | High | Negative | Yes | One scenario outline covers the three combinations |
| TC-040 | FR-020 | Account | Verify sign up is rejected for a username that is taken | An account exists | 1. Open sign up<br>2. Enter the existing username<br>3. Submit | Existing test account | "This user already exist." is shown | High | Negative | Yes | Stable result that protects a main flow |
| TC-041 | FR-021 | Account | Verify customer can log in with correct details | An account exists, not logged in | 1. Open log in<br>2. Enter the correct details<br>3. Submit | Existing test account | "Welcome" and the username are shown. Log out replaces Log in and Sign up | High | Positive | Yes | Many other tests depend on it |
| TC-042 | FR-021 | Account | Verify customer stays logged in after reloading the page | Logged in | 1. Reload the page | Existing test account | The customer is still logged in | Medium | Edge | Yes | Stable result that protects a main flow |
| TC-043 | FR-022 | Account | Verify log in is rejected when details are missing | Not logged in | 1. Open log in<br>2. Leave out the username, the password or both<br>3. Submit | Existing test account | "Please fill out Username and Password." is shown | High | Negative | Yes | One scenario outline covers the three combinations |
| TC-044 | FR-022 | Account | Verify log in is rejected for an unknown username | Not logged in | 1. Open log in<br>2. Enter a username that does not exist<br>3. Submit | Made-up username | "User does not exist." is shown | High | Negative | Yes | Stable result that protects a main flow |
| TC-045 | FR-022 | Account | Verify log in is rejected for a wrong password | An account exists | 1. Open log in<br>2. Enter the username and a wrong password<br>3. Submit | Existing test account | "Wrong password." is shown | High | Negative | Yes | Stable result that protects a main flow |
| TC-046 | FR-022 | Account | Verify log in is rejected when the username or password is in the wrong case | An account exists | 1. Open log in<br>2. Enter the username in the wrong case and submit<br>3. Repeat with the password in the wrong case | Existing test account | "User does not exist." is shown for the username and "Wrong password." for the password | Medium | Edge | Yes | One scenario outline covers both fields |
| TC-047 | FR-023 | Account | Verify customer can log out | Logged in | 1. Choose Log out | Existing test account | The home page opens and offers Log in and Sign up | High | Positive | Yes | Stable result that protects a main flow |
| TC-048 | FR-028 | Account | Verify closing sign up does not create an account | Not logged in | 1. Open sign up<br>2. Close it without submitting | None | Sign up closes and the visitor is still a guest | Low | Edge | Yes | Quick to automate with the sign up steps |

## Contact

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-049 | FR-024 | Contact | Verify visitor can send a message | None | 1. Open Contact<br>2. Enter an email, name and message<br>3. Send | tester@example.com, made-up name and message | "Thanks for the message!!" is shown | Medium | Positive | Yes | Checks the message on screen only. See OBS-009 |
| TC-050 | FR-025 | Contact | Verify empty message is rejected | None | 1. Open Contact<br>2. Leave everything empty<br>3. Send | None | A message asks for the missing details | Medium | Negative | No | Fails today because of OBS-008. Automate once the business confirms the rule and it is fixed |
| TC-051 | FR-025 | Contact | Verify invalid email address is rejected | None | 1. Open Contact<br>2. Enter an invalid email<br>3. Send | not-an-email | A message asks for a valid email | Medium | Negative | No | Fails today because of OBS-008. Automate once the business confirms the rule and it is fixed |
| TC-052 | FR-025 | Contact | Verify sent message reaches the store | Access to the store's inbox | 1. Send a message<br>2. Check the inbox | Made-up message | The message arrives unchanged | High | Positive | No | Needs access to the receiving system. Expected to fail because of OBS-009 |

## About

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-053 | FR-026 | About | Verify About us offers the company video | None | 1. Open About us | None | The company video is shown and ready to play | Low | Positive | Yes | Checks that the video is offered, not that it plays |
| TC-054 | FR-026 | About | Verify company video plays and stops when closed | None | 1. Open About us<br>2. Play the video<br>3. Close About us | None | The video plays and then stops when About us is closed | Low | Positive | No | Video support differs between automated browsers. Quick to check by eye |

## Cross-cutting

| ID | Requirement | Module | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Automate | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-055 | NFR-001 | Cross-cutting | Verify main flows work in every supported browser | None | 1. Run the high-priority cases in each browser | Chromium, Firefox, WebKit | The results are the same in every browser | High | Positive | No | Not a separate scenario. Run the automated suite once per browser |
| TC-056 | NFR-002 | Cross-cutting | Verify store is usable on a phone screen | None | 1. Open the store at 375 pixels wide<br>2. Go through the main flows | 375 x 740 screen | Everything can be read and used without sideways scrolling | Medium | Positive | No | Layout needs human judgement |
| TC-057 | NFR-003 | Cross-cutting | Verify product list appears quickly | None | 1. Open the store with an empty cache<br>2. Measure the time until products are shown<br>3. Repeat 5 times | Normal broadband connection | The median is 3 seconds or less | Medium | Positive | No | Results on a shared public site vary too much for a pass or fail check |
| TC-058 | NFR-004 | Cross-cutting | Verify store can be used with a keyboard only | None | 1. Complete the main flows without a mouse<br>2. Press Enter to submit each form | None | Everything can be reached and submitted, and the focus is always visible | Medium | Edge | No | Needs human judgement. Related to OBS-012 |
| TC-059 | NFR-004 | Cross-cutting | Verify images and fields are described for screen readers | None | 1. Check images and form fields with a screen reader or accessibility checker | None | Every product image and form field has a meaningful description | Medium | Positive | No | Fails today because of OBS-013. Automate once the business confirms the rule and it is fixed |

## Summary

| Module | Cases | Automate | Manual | Positive | Negative | Edge |
|---|---:|---:|---:|---:|---:|---:|
| Home | 12 | 7 | 5 | 9 | 0 | 3 |
| Product | 6 | 4 | 2 | 3 | 1 | 2 |
| Cart | 8 | 8 | 0 | 3 | 1 | 4 |
| Checkout | 11 | 6 | 5 | 5 | 3 | 3 |
| Account | 11 | 11 | 0 | 3 | 5 | 3 |
| Contact | 4 | 1 | 3 | 2 | 2 | 0 |
| About | 2 | 1 | 1 | 2 | 0 | 0 |
| Cross-cutting | 5 | 0 | 5 | 4 | 0 | 1 |
| **Total** | **59** | **38** | **21** | **31** | **12** | **16** |

About us has no negative case because it takes no input. Home has none because its choices are fixed.

## Traceability matrix

**Gap** means that no test case covers the requirement. **Manual only** means that test cases exist but none is automated.

| Requirement | Basis | Test cases | Feature files | Coverage |
|---|---|---|---|---|
| FR-001 | Observed | TC-001 | features/home.feature | Automated |
| FR-002 | Observed | TC-002 | features/home.feature | Automated |
| FR-003 | Observed | TC-003, TC-004 | features/home.feature | Automated |
| FR-004 | Observed | TC-005 | features/home.feature | Automated |
| FR-005 | Assumed | TC-006, TC-007, TC-008 | None | Manual only |
| FR-006 | Observed | TC-009, TC-010 | None | Manual only |
| FR-007 | Observed | TC-013, TC-014, TC-015 | features/product.feature | Automated and manual |
| FR-008 | Assumed | TC-016 | None | Manual only |
| FR-009 | Observed | TC-017, TC-018 | features/product.feature | Automated |
| FR-010 | Observed | TC-019, TC-020, TC-021 | features/cart.feature | Automated |
| FR-011 | Observed | TC-022, TC-023 | features/cart.feature | Automated |
| FR-012 | Observed | TC-024, TC-025, TC-026 | features/cart.feature | Automated |
| FR-013 | Observed | TC-027 | features/checkout.feature | Automated |
| FR-014 | Observed | TC-031, TC-032 | features/checkout.feature | Automated |
| FR-015 | Observed | TC-028, TC-029, TC-030 | features/checkout.feature | Automated |
| FR-016 | Assumed | TC-033 | None | Manual only |
| FR-017 | Assumed | TC-034 | None | Manual only |
| FR-018 | Assumed | TC-035, TC-036 | None | Manual only |
| FR-019 | Observed | TC-038 | features/account.feature | Automated |
| FR-020 | Observed | TC-039, TC-040 | features/account.feature | Automated |
| FR-021 | Observed | TC-041, TC-042 | features/account.feature | Automated |
| FR-022 | Observed | TC-043, TC-044, TC-045, TC-046 | features/account.feature | Automated |
| FR-023 | Observed | TC-047 | features/account.feature | Automated |
| FR-024 | Observed | TC-049 | features/contact.feature | Automated |
| FR-025 | Assumed | TC-050, TC-051, TC-052 | None | Manual only |
| FR-026 | Observed | TC-053, TC-054 | features/about.feature | Automated and manual |
| FR-027 | Observed | TC-011, TC-012 | features/home.feature | Automated |
| FR-028 | Observed | TC-037, TC-048 | features/account.feature | Automated and manual |
| FR-029 | Assumed | None | None | **Gap** |
| NFR-001 | Assumed | TC-055 | None | Manual only |
| NFR-002 | Assumed | TC-056 | None | Manual only |
| NFR-003 | Assumed | TC-057 | None | Manual only |
| NFR-004 | Assumed | TC-058, TC-059 | None | Manual only |
| NFR-005 | Assumed | None | None | **Gap** |
| NFR-006 | Assumed | None | None | **Gap** |

### Requirements with no coverage

| Requirement | Why |
|---|---|
| FR-029 | The password rules are not defined. See question 6 in the BRD |
| NFR-005 | Security testing is out of scope on this shared public site |
| NFR-006 | Availability targets are not defined, and load testing is out of scope |
