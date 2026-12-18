import "./commands";

beforeEach(() => {
  cy.env(["CF_CLIENT_ID", "CF_CLIENT_SECRET"]).then(
    ({ CF_CLIENT_ID, CF_CLIENT_SECRET }) => {
      if (CF_CLIENT_ID && CF_CLIENT_SECRET) {
        cy.intercept(
          "https://paciente-staging.lacreisaude.com.br/**",
          (req) => {
            req.headers["CF-Access-Client-Id"] = CF_CLIENT_ID;
            req.headers["CF-Access-Client-Secret"] = CF_CLIENT_SECRET;
          },
        );
      }
    },
  );
});
