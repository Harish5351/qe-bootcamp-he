Feature: Shopping cart

  @regression @cart @smoke-candidate @TC-019
  Scenario: Verify cart lists the added products and their total
    Given I have added products to my cart
    When I open the cart page
    Then my cart contains the expected products and total

  @regression @cart @DMHE-TC-019
  Scenario: Verify guest can add different products to the cart
    When I add products to my cart
    Then I see the "product added" message for every product
    When I open the cart page
    Then my cart contains the expected products and total

  @regression @cart @TC-020 @DMHE-TC-020
  Scenario: Verify guest can add the same product to the cart twice
    Given I launch the store
    And I open the product page
    When I add the product to my cart
    Then I see the "product added" message
    When I add the product to my cart
    Then I see the "product added" message
    When I open the cart page
    Then my cart contains the expected products and total

  @regression @cart @DMHE-TC-021
  Scenario: Verify product is not in the cart when it is only viewed
    Given I launch the store
    When I open the product page
    Then I can add the product to my cart
    When I open the cart page
    Then my cart is empty

  @regression @cart @TC-021
  Scenario: Verify empty cart shows no products and no total
    Given I launch the store
    When I open the cart page
    Then my cart is empty

  @regression @cart @TC-022
  Scenario: Verify removing a product updates the total
    Given I have added products to my cart
    And I open the cart page
    When I remove a product from my cart
    Then my cart contains the remaining products and total

  @regression @cart @TC-023
  Scenario: Verify removing the last product empties the cart
    Given I have added a product to my cart
    And I open the cart page
    When I remove a product from my cart
    Then my cart is empty

  @regression @cart @TC-024
  Scenario: Verify cart is kept after reloading the page
    Given I have added a product to my cart
    And I open the cart page
    When I reload the page
    Then my cart contains the expected products and total

  @regression @cart @TC-025
  Scenario: Verify customer cart is kept after logging out and in again
    Given I am logged in as a customer with an empty cart
    And I have added a product to my cart
    When I log out
    And I log in with my account
    Then I am welcomed by my username
    When I open the cart page
    Then my cart contains the expected products and total

  @regression @cart @TC-026
  Scenario: Verify customer cart is hidden after logging out
    Given I am logged in as a customer with an empty cart
    And I have added a product to my cart
    When I log out
    And I open the cart page
    Then my cart is empty
