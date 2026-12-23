Feature: Product page

  @regression @product @smoke-candidate @TC-013
  Scenario: Verify product page shows the product information
    Given I launch the store
    When I open the product page
    Then the product name, price, description and image are displayed
    And I can add the product to my cart

  @planned @regression @product @TC-014
  Scenario: Verify product from the second page of the catalogue can be opened
    Given I launch the store
    And I go to the next page of the catalogue
    When I open the product page
    Then the product name, price, description and image are displayed

  @regression @product @TC-017 @DMHE-TC-017
  Scenario: Verify guest can add a product to the cart
    Given I launch the store
    And I open the product page
    When I add the product to my cart
    Then I see the "product added" message
    When I open the cart page
    Then my cart contains the expected products and total

  @regression @product @TC-018 @DMHE-TC-018
  Scenario: Verify customer can add a product to the cart
    Given I am logged in as a customer with an empty cart
    And I launch the store
    And I open the product page
    When I add the product to my cart
    Then I see the "product added" message
    When I open the cart page
    Then my cart contains the expected products and total
