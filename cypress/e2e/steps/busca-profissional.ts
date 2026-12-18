import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que estou na página de busca de pessoa profissional", () => {
  cy.login();
  cy.visit("saude/paciente/profissionais/buscar/");
});

When("envio a busca", () => {
  cy.get("[role='searchbox'] + button[type='submit']").click();
});

When("preencho o campo de busca com {string}", (term: string) => {
  cy.get("input[name='search']").should("be.visible").type(term);
});

Then("devo ver a lista de pessoas profissionais disponíveis", () => {
  cy.get("[data-qa-id='main-section-div']")
    .should("be.visible")
    .then(($mainSection) => {
      const resultCount = parseInt(
        $mainSection.find("span").toArray()[0].textContent,
      );
      cy.log(`Número de resultados encontrados: ${resultCount}`);

      cy.get("#main-content")
        .should("be.visible")
        .find(".sc-kgOKUu")
        .should("be.visible")
        .should("have.length.at.least", resultCount);
    });
});
