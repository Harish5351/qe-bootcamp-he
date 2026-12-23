Feature: Shopping cart

  @regression @cart @smoke-candidate @TC-019
  Scenario: Cart lists the added products and their total
    Given I have added products to my cart
    When I open my cart
    Then my cart contains the expected products and total

  @planned @regression @cart @TC-020
  Scenario: Same product added twice is listed twice
    Given I have added the same product to my cart twice
    When I open my cart
    Then my cart contains the expected products and total

  @planned @regression @cart @TC-021
  Scenario: Empty cart shows no products and no total
    Given I launch the store
    When I open my cart
    Then my cart is empty

  @planned @regression @cart @TC-022
  Scenario: Removing a product updates the total
    Given I have added products to my cart
    And I open my cart
    When I remove a product from my cart
    Then my cart contains the expected products and total

  @planned @regression @cart @TC-023
  Scenario: Removing the last product empties the cart
    Given I have added a product to my cart
    And I open my cart
    When I remove a product from my cart
    Then my cart is empty

  @planned @regression @cart @TC-024
  Scenario: Cart is kept when the page is reloaded
    Given I have added a product to my cart
    And I open my cart
    When I reload the page
    Then my cart contains the expected products and total

  @planned @regression @cart @TC-025
  Scenario: Customer cart is kept after logging out and in again
    Given I am logged in as a customer with an empty cart
    And I have added a product to my cart
    When I log out
    And I log in with my account
    And I open my cart
    Then my cart contains the expected products and total

  @planned @regression @cart @TC-026
  Scenario: Customer cart is hidden after logging out
    Given I am logged in as a customer with an empty cart
    And I have added a product to my cart
    When I log out
    And I open my cart
    Then my cart is empty
