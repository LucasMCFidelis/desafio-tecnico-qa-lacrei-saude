declare namespace Cypress {
  interface Chainable {
    login(emailParam?: string, senhaParam?: string): Chainable<void>;
  }
}