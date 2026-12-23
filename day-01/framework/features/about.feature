Feature: About us

  @planned @regression @about @TC-053
  Scenario: Verify About us offers the company video
    Given I launch the store
    When I open the information about the company
    Then the company video is offered
