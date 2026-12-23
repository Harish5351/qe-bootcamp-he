Feature: Product page

  @regression @product @smoke-candidate @TC-013
  Scenario: Product page shows the product information
    Given I launch the store
    When I open a product
    Then the product name, price, description and image are displayed
    And I can add the product to my cart

  @planned @regression @product @TC-014
  Scenario: Product from the second page of the catalogue can be opened
    Given I launch the store
    And I go to the next page of the catalogue
    When I open a product
    Then the product name, price, description and image are displayed

  @planned @regression @product @TC-017
  Scenario: Guest can add a product to the cart
    Given I am viewing a product
    When I add the product to my cart
    Then I am told that the product was added

  @planned @regression @product @TC-018
  Scenario: Customer can add a product to the cart
    Given I am logged in as a customer with an empty cart
    And I am viewing a product
    When I add the product to my cart
    Then I am told that the product was added
