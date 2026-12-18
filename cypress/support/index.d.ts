declare namespace Cypress {
  interface Chainable {
    login(emailParam?: string, senhaParam?: string): Chainable<void>;
    fillCadastreForm(data: CadastreFormData): Chainable<void>;
  }
}
