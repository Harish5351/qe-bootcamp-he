Feature: Contact

  @planned @regression @contact @TC-049
  Scenario: Verify visitor can send a message
    Given I launch the store
    When I send a message to the store
    Then I see the "message received" message
