# Product requirements: Demoblaze demo store

| | |
|---|---|
| Version | 1.1 |
| Date | 23 December 2026 |
| Application | https://www.demoblaze.com/ |
| Status | Draft for training |

This document is based on how the live demo site behaves. It is not an official specification. PRD-07 is the exception: it describes a planned change that the live site does not have yet.

## 1. Goal

Demoblaze is an online store for phones, laptops and monitors. Shoppers can browse the catalogue, fill a cart and place an order, with or without an account.

## 2. Users

- **Guest:** a visitor without an account. Can browse, use a cart, place an order and send a message.
- **Customer:** a visitor with an account. Can do everything a guest can, and keeps the cart after logging out.

## 3. Requirements

### Catalogue

**PRD-01 Product categories.** The home page shows three categories in this order: Phones, Laptops, Monitors.

**PRD-02 Product list.** The home page lists 9 products on the first page. Each product has a name, a price in US dollars, a description and an image.

**PRD-03 Filter by category.** Choosing a category lists only its products: 7 phones, 6 laptops or 2 monitors.

### Product and cart

**PRD-05 Product page.** Each product has a page with its name, image, description and price, marked "*includes tax".

**PRD-06 Add to cart.** Shoppers can add a product to the cart from its page. A message confirms it: "Product added" for guests and "Product added." for customers.

**PRD-07 View cart.** The cart lists every added product with its image, name and price. A product that is added more than once has one row with its quantity. The total is the sum of each price multiplied by its quantity.

**PRD-08 Remove from cart.** Shoppers can delete a product from the cart. Only that row is removed, and the total is updated.

### Checkout

**PRD-09 Order form.** The order form shows the cart total and asks for name, country, city, credit card, month and year.

**PRD-10 Required order details.** Name and credit card are required. If either is empty, the message "Please fill out Name and Creditcard." is shown and no order is placed.

**PRD-11 Order confirmation.** A completed order shows "Thank you for your purchase!" with an order ID, the amount, the card number and the name. The amount equals the cart total, and the cart is then empty.

### Account

**PRD-12 Sign up.** A visitor can create an account with a new username and a password. The message "Sign up successful." is shown. If the username is taken, the message is "This user already exist."

**PRD-13 Log in.** A customer can log in with the correct username and password. The menu then shows "Welcome" and the username.

**PRD-14 Rejected log in.** Empty details give "Please fill out Username and Password." An unknown username gives "User does not exist." A wrong password gives "Wrong password."

**PRD-15 Log out.** A customer can log out. The home page opens, and Log in and Sign up are offered again.

### Contact

**PRD-16 Contact form.** A visitor can send a message with an email, a name and a text. The message "Thanks for the message!!" is shown.

## 4. Out of scope

- Real payments, delivery and refunds
- Product search
- Changing the quantity of a product in the cart
- Password reset and order history
- Store administration

## 5. Constraints

- The site is a shared public demo. Use made-up data only, including for card details.
- The store must work in Chromium, Firefox and WebKit.
