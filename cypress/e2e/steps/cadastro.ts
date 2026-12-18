import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import { generateUniqueEmail } from "../../support/utils";

Given("que estou na página de cadastro de pessoa usuária", () => {
  cy.visit("/saude/paciente/cadastrar/");
});

Given("que existe uma conta cadastrada com o e-mail predefinido", () => {
  cy.env(["USER_EMAIL", "USER_PASSWORD"]).then(
    ({ USER_EMAIL, USER_PASSWORD }) => {
      cy.request({
        method: "POST",
        url: "https://api-staging.lacreisaude.com.br/v1/lacreiid/user/",
        body: {
          first_name: "sasss",
          last_name: "aaaa",
          email: USER_EMAIL,
          password1: USER_PASSWORD,
          password2: USER_PASSWORD,
          accepted_privacy_document: true,
          is_18_years_old_or_more: true,
        },
        failOnStatusCode: false,
        log: false,
      }).then((response) => {
        expect(response.status).to.be.eql(409);
      });
    },
  );
});

When("preencho todos os campos obrigatórios com dados válidos", () => {
  const newUserEmail = generateUniqueEmail();
  cy.fillCadastreForm({
    firstName: "John",
    lastName: "Doe",
    email: newUserEmail,
    emailConfirmation: newUserEmail,
    password: "!Teste123",
    passwordConfirmation: "!Teste123",
  });
});

When(
  "preencho os campos 'E-mail' e 'Confirme seu e-mail' com o e-mail predefinido",
  () => {
    cy.env(["USER_EMAIL"]).then(({ USER_EMAIL }) => {
      cy.fillCadastreForm({
        email: USER_EMAIL,
        emailConfirmation: USER_EMAIL,
      });
    });
  },
);

When(
  "preencho os campos senha e confirme sua senha com {string}",
  (password: string) => {
    cy.fillCadastreForm({
      password: password,
      passwordConfirmation: password,
    });
  },
);

When("preencho o campo confirme seu e-mail com um valor diferente", () => {
  cy.fillCadastreForm({
    emailConfirmation: generateUniqueEmail(),
  });
});

When("preencho o campo confirme sua senha com um valor diferente", () => {
  cy.fillCadastreForm({
    passwordConfirmation: "diferente@123W",
  });
});

When("aceito os termos obrigatórios", () => {
  cy.get('[name="acceptedPrivacyDocument"]').should("be.visible").check();
  cy.get('[name="is18YearsOldOrMore"]').should("be.visible").check();
});

When("envio o formulário de cadastro", () => {
  cy.get('button[type="submit"]').should("be.visible").click();
});

Then("devo ser redirecionada para a página de confirmação de cadastro", () => {
  cy.url().should("include", "/saude/paciente/verificar-email/");
});

Then("devo permanecer na página de cadastro", () => {
  cy.url().should("include", "/saude/paciente/cadastrar/");
});

Then("devo ver uma mensagem informando que o e-mail já está em uso", () => {
  cy.get('[role="alert"]')
    .should("be.visible")
    .and(
      "contain.text",
      "Já existe um usuário cadastrado com este endereço de e-mail.",
    );
});

Then("devo ver uma mensagem informando que os e-mails não coincidem", () => {
  cy.get('[role="alert"]')
    .should("be.visible")
    .and("contain.text", "Os e-mails não correspondem, digite novamente.");
});

Then("devo ver uma mensagem informando que as senhas não coincidem", () => {
  cy.get('[role="alert"]')
    .should("be.visible")
    .and("contain.text", "Senhas incompatíveis, tente novamente.");
});

Then(
  "o sistema deve sinalizar que há critérios obrigatórios da senha não atendidos",
  () => {
    cy.get("#password1-criteria")
      .should("be.visible")
      .find('svg[fill="error"]')
      .should("have.length.at.least", 1);
  },
);

Then("o botão de envio do formulário deve estar desabilitado", () => {
  cy.get('button[type="submit"]').should("be.disabled");
});
