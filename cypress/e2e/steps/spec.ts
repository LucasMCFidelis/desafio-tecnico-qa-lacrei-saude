import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("I visit duckduckgo.com", () => {
  cy.visit("https://www.duckduckgo.com");
});

Then("I should see a search bar", () => {
  cy.get('[data-testid="sidemenu-button"]')
    .should("have.attr", "aria-label", "Menu")
});
