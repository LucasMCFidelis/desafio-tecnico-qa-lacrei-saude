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
        .and('contain.text', 'Boas-vindas à Lacrei Saúde');
    });
  });
});