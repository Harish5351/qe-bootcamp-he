Feature: Customer account

  Background:
    Given I launch the store

  @planned @regression @account @TC-038
  Scenario: Verify visitor can sign up
    When I sign up with a new username
    Then I see the "sign up successful" message
    And I am offered the choice to log in or sign up

  @planned @regression @account @TC-039
  Scenario Outline: Verify sign up is rejected when <condition>
    When I sign up without <missing>
    Then I see the "missing account details" message

    Examples:
      | condition              | missing               |
      | the username is empty  | username              |
      | the password is empty  | password              |
      | both details are empty | username and password |

  @planned @regression @account @TC-040
  Scenario: Verify sign up is rejected for a username that is taken
    When I sign up with a username that is taken
    Then I see the "username taken" message

  @regression @account @smoke-candidate @TC-041
  Scenario: Verify customer can log in with correct details
    When I log in with my account
    Then I am welcomed by my username
    And I am offered the choice to log out

  @planned @regression @account @TC-042
  Scenario: Verify customer stays logged in after reloading the page
    Given I log in with my account
    And I am welcomed by my username
    When I reload the page
    Then I am welcomed by my username

  @planned @regression @account @TC-043
  Scenario Outline: Verify log in is rejected when <condition>
    When I log in without <missing>
    Then I see the "missing account details" message

    Examples:
      | condition              | missing               |
      | the username is empty  | username              |
      | the password is empty  | password              |
      | both details are empty | username and password |

  @planned @regression @account @TC-044
  Scenario: Verify log in is rejected for an unknown username
    When I log in with an unknown username
    Then I see the "unknown username" message

  @planned @regression @account @TC-045
  Scenario: Verify log in is rejected for a wrong password
    When I log in with a wrong password
    Then I see the "wrong password" message

  @planned @regression @account @TC-046
  Scenario Outline: Verify log in is rejected when the <detail> is in the wrong case
    When I log in with my <detail> in the wrong case
    Then I see the "<message>" message

    Examples:
      | detail   | message          |
      | username | unknown username |
      | password | wrong password   |

  @planned @regression @account @TC-047
  Scenario: Verify customer can log out
    Given I log in with my account
    And I am welcomed by my username
    When I log out
    Then I am on the home page
    And I am offered the choice to log in or sign up

  @planned @regression @account @TC-048
  Scenario: Verify closing sign up does not create an account
    When I close sign up without submitting it
    Then I am offered the choice to log in or sign up
