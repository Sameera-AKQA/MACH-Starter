Feature: Critical user journeys
  Exercises navigation patterns that depend on CMS content, Algolia, and shared UI — not only static HTML.

  Scenario: Header search reaches site search results
    Given I open path "/"
    When I open the header search interface
    And I submit a search query "news"
    Then I should be on the search page
    And I should see search results heading
