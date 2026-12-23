Feature: Checkout

  @regression @checkout @TC-027 @DMHE-TC-010
  Scenario: Verify order form shows the cart total and asks for order details
    Given I have added products to my cart
    When I start an order
    Then the order form shows my cart total
    And the order form asks for my buyer and card details

  @planned @regression @checkout @TC-028
  Scenario: Verify customer can place an order with all details
    Given I am logged in as a customer with an empty cart
    And I have added products to my cart
    When I place an order with all details
    Then my purchase is confirmed with the correct order details

  @regression @checkout @smoke-candidate @TC-029 @DMHE-TC-011
  Scenario: Verify guest can place an order with all details
    Given I have added products to my cart
    When I place an order with all details
    Then my purchase is confirmed with the correct order details

  @regression @checkout @TC-030 @DMHE-TC-015
  Scenario: Verify cart is empty after a logged in customer completes an order
    Given I am logged in as a customer with an empty cart
    And I have added a product to my cart
    When I place an order with all details
    Then my purchase is confirmed with the correct order details
    When I close the purchase confirmation
    Then I am on the home page
    When I open the cart page
    Then my cart is empty

  @regression @checkout @TC-031
  Scenario Outline: Verify order is rejected when <condition>
    Given I have added a product to my cart
    When I place an order without <missing>
    Then I see the "missing order details" message
    And no purchase is confirmed
    When I close the order form
    And I reload the page
    Then my cart contains the expected products and total

    @DMHE-TC-012
    Examples:
      | condition         | missing |
      | the name is empty | name    |

    @DMHE-TC-013
    Examples:
      | condition                | missing     |
      | the credit card is empty | credit card |

    @DMHE-TC-014
    Examples:
      | condition                      | missing              |
      | name and credit card are empty | name and credit card |

  @regression @checkout @TC-032 @DMHE-TC-016
  Scenario: Verify guest can order with only name and card after a rejected attempt
    Given I have added a product to my cart
    When I place an order without credit card
    Then I see the "missing order details" message
    When I add the missing details and buy
    Then my purchase is confirmed with the correct order details
