@dynamic
Feature: Dynamic Content flow on SauceDemo
  As a user
  I want to verify dynamic product details and footer social links
  So that the app content is consistent and correct

  Background:
    Given I open the SauceDemo login page
    And I login as "standard_user" with password "secret_sauce"
    Then I should be on the inventory page

  @smoke
  Scenario Outline: UC-1 Product Details Verification for "<productName>"
    When I capture the inventory data for "<productName>"
    And I open the details page for "<productName>"
    Then the product details should match the inventory data
    And I add the product to the cart from the details page
    Then the cart badge should show 1 item

    Examples:
      | productName              |
      | Sauce Labs Fleece Jacket |

  Scenario: UC-2 Footer & Social Links exist and open correct URLs
    When I scroll to the footer
    Then the social links should exist
    And the social links should open correct urls in a new tab

