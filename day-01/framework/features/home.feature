Feature: Home page

  @smoke
  Scenario: Verify product categories are displayed
    Given I launch the store
    Then the product categories are displayed

  @smoke @regression @home @TC-002
  Scenario: Verify first page of the catalogue lists products with prices
    Given I launch the store
    Then the first page of the catalogue is displayed
    And every listed product has a name, price, description and image

  @planned @regression @home @TC-003
  Scenario Outline: Verify shoppers can filter products by category <category>
    Given I launch the store
    When I choose the category <category>
    Then only the products of the chosen category are displayed

    Examples:
      | category |
      | Phones   |
      | Laptops  |
      | Monitors |

  @planned @regression @home @TC-004
  Scenario: Verify clearing the category filter shows the full catalogue
    Given I launch the store
    And I choose the category Monitors
    When I clear the category filter
    Then the first page of the catalogue is displayed

  @planned @regression @home @TC-005
  Scenario: Verify next page shows the remaining products
    Given I launch the store
    When I go to the next page of the catalogue
    Then the remaining products are displayed
    And there is no further page

  @planned @regression @home @TC-011
  Scenario: Verify shoppers can return to the home page from a product
    Given I launch the store
    And I open the product page
    When I open the home page
    Then I am on the home page
    And the first page of the catalogue is displayed

  @planned @regression @home @TC-012
  Scenario: Verify guests are offered log in and sign up
    Given I launch the store
    Then I am offered the choice to log in or sign up
    And I am not offered the choice to log out
