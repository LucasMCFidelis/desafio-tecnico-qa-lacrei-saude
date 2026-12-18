import { CadastreFormData } from "./types";

Cypress.Commands.add("login", (emailParam, senhaParam) => {
    cy.env(['USER_EMAIL', 'USER_PASSWORD']).then(({ USER_EMAIL, USER_PASSWORD }) => {
        const email = emailParam || USER_EMAIL;
        const senha = senhaParam || USER_PASSWORD;

        cy.session([email, senha], () => {
            cy.visit('/');
            cy.get('[name="email"]').should('be.visible').type(email);
            cy.get('[name="password"]').type(senha, { log: false });
            cy.get('.sc-f55b6cdd-0 > .sc-kMribo').click();

            cy.get('.sc-fBWQRz')
                .should('be.visible')
                .and('contain.text', 'Boas-vindas à Lacrei Saúde!');
        });
    });
});

Cypress.Commands.add("fillCadastreForm", (data: CadastreFormData) => {
    if (data.firstName) {
        cy.get('[name="firstName"]').should('be.visible').type(data.firstName);
    }
    if (data.lastName) {
        cy.get('[name="lastName"]').should('be.visible').type(data.lastName);
    }
    if (data.email) {
        cy.get('[name="email"]').should('be.visible').clear().type(data.email);
    }
    if (data.emailConfirmation) {
        cy.get('[name="email2"]').should('be.visible').clear().type(data.emailConfirmation);
    }
    if (data.password) {
        cy.get('[name="password1"]').should('be.visible').clear().type(data.password, { log: false });
    }
    if (data.passwordConfirmation) {
        cy.get('[name="password2"]').should('be.visible').clear().type(data.passwordConfirmation, { log: false });
    }
});