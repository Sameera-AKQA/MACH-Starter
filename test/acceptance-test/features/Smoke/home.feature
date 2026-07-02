@smoke
Feature: Smoke
  Minimal layout checks — run against any healthy deployment.

  Scenario: Home page renders layout shell
    Given I open path "/"
    Then I should see the main landmark
