Feature: Accessibility baseline
  Axe scoped to `<main>`; third-party `<iframe>` embeds (e.g. YouTube) are excluded.

  @accessibility
  @a11y
  Scenario: Home passes critical axe checks in main region
    Given I open path "/"
    Then the page should not have critical or serious axe violations in main
