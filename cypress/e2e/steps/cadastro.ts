import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { generateUniqueEmail } from "../../support/utils";

Given("que estou na página de cadastro de pessoa usuária", () => {
  cy.visit("/saude/paciente/cadastrar/");
});

When("preencho todos os campos obrigatórios com dados válidos", () => {
  const newUserEmail = generateUniqueEmail();
  cy.fillCadastreForm({
    firstName: "John",
    lastName: "Doe",
    email: newUserEmail,
    emailConfirmation: newUserEmail,
    password: "!Teste123",
    passwordConfirmation: "!Teste123"
  });
});

When("aceito os termos obrigatórios", () => {
  cy.get('[name="acceptedPrivacyDocument"]').should('be.visible').check();
  cy.get('[name="is18YearsOldOrMore"]').should('be.visible').check();
});

When("envio o formulário de cadastro", () => {
  cy.get('button[type="submit"]').should('be.visible').click();
});

Then("devo ser redirecionada para a página de confirmação de cadastro", () => {
  cy.url().should('include', '/saude/paciente/verificar-email/');
});
