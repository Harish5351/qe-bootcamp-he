Feature: Contact

  @planned @regression @contact @TC-049
  Scenario: Visitor can send a message
    Given I launch the store
    When I send a message to the store
    Then I am thanked for my message
