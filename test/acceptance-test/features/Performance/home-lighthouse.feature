@lighthouse
Feature: Home performance
  Lighthouse budgets for the home page (run against remote staging or set FORCE_LIGHTHOUSE_ON_LOCAL_DEV=true locally).

  Scenario: Lighthouse audit for home page
    Given I open path "/"
    Then the lighthouse audit should pass with the following scores
      | performance    | 90 |
      | accessibility  | 90 |
      | best-practices | 90 |
      | seo            | 90 |
