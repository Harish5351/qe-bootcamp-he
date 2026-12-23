Feature: Checkout

  @planned @regression @checkout @TC-027
  Scenario: Order form shows the cart total
    Given I have added products to my cart
    When I start an order
    Then the order form shows my cart total
    And the order form asks for my buyer and card details

  @planned @regression @checkout @TC-028
  Scenario: Customer can place an order
    Given I am logged in as a customer with an empty cart
    And I have added products to my cart
    When I place an order with all details
    Then my purchase is confirmed with the correct order details

  @regression @checkout @smoke-candidate @TC-029
  Scenario: Guest can place an order
    Given I have added products to my cart
    When I place an order with all details
    Then my purchase is confirmed with the correct order details

  @planned @regression @checkout @TC-030
  Scenario: Cart is empty after an order is completed
    Given I am logged in as a customer with an empty cart
    And I have added products to my cart
    And I place an order with all details
    When I close the purchase confirmation
    Then I am on the home page
    When I open my cart
    Then my cart is empty

  @planned @regression @checkout @TC-031
  Scenario Outline: Order is rejected when required details are missing: <missing>
    Given I have added a product to my cart
    When I place an order without <missing>
    Then I am told to fill in the required order details
    And no purchase is confirmed

    Examples:
      | missing              |
      | name                 |
      | credit card          |
      | name and credit card |

  @planned @regression @checkout @TC-032
  Scenario: Order is accepted with only the required details
    Given I have added a product to my cart
    When I place an order with only the required details
    Then my purchase is confirmed with the correct order details
