Feature: Customer account

  Background:
    Given I launch the store

  @planned @regression @account @TC-038
  Scenario: Visitor can sign up
    When I sign up with a new username
    Then I am told that the sign up was successful
    And I am offered the choice to log in or sign up

  @planned @regression @account @TC-039
  Scenario Outline: Sign up is rejected when details are missing: <missing>
    When I sign up without <missing>
    Then I am told to fill in the username and password

    Examples:
      | missing               |
      | username              |
      | password              |
      | username and password |

  @planned @regression @account @TC-040
  Scenario: Sign up is rejected for a username that is taken
    When I sign up with a username that is taken
    Then I am told that the user already exists

  @regression @account @smoke-candidate @TC-041
  Scenario: Customer can log in
    When I log in with my account
    Then I am welcomed by my username
    And I am offered the choice to log out

  @planned @regression @account @TC-042
  Scenario: Customer stays logged in after a page reload
    Given I log in with my account
    When I reload the page
    Then I am welcomed by my username

  @planned @regression @account @TC-043
  Scenario Outline: Log in is rejected when details are missing: <missing>
    When I log in without <missing>
    Then I am told to fill in the username and password

    Examples:
      | missing               |
      | username              |
      | password              |
      | username and password |

  @planned @regression @account @TC-044
  Scenario: Log in is rejected for an unknown username
    When I log in with an unknown username
    Then I am told that the user does not exist

  @planned @regression @account @TC-045
  Scenario: Log in is rejected for a wrong password
    When I log in with a wrong password
    Then I am told that the password is wrong

  @planned @regression @account @TC-046
  Scenario Outline: Log in checks upper and lower case: <detail>
    When I log in with my <detail> in the wrong case
    Then I am told that <reason>

    Examples:
      | detail   | reason                  |
      | username | the user does not exist |
      | password | the password is wrong   |

  @planned @regression @account @TC-047
  Scenario: Customer can log out
    Given I log in with my account
    When I log out
    Then I am on the home page
    And I am offered the choice to log in or sign up

  @planned @regression @account @TC-048
  Scenario: Closing sign up does not create an account
    When I close sign up without submitting it
    Then I am offered the choice to log in or sign up
