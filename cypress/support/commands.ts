/// <reference types="cypress" />

interface RegistrarCandidatoParams {
  firstName: string;
  lastName: string;
  email: string;
  pais: string;
}

Cypress.Commands.add('registrarCandidato', (params: RegistrarCandidatoParams) => {
  const { firstName, lastName, email, pais } = params;

  // Llenar input firstName
  cy.get('input[name="firstName"]').type(firstName);

  // Llenar input lastName
  cy.get('input[name="lastName"]').type(lastName);

  // Llenar input email
  cy.get('input[name="email"]').type(email);

  // Hacer click en el dropdown de país
  cy.get('button[id*="_r_bf_"]').click();

  // Esperar a que aparezca la lista de opciones y seleccionar el país
  cy.get('div[role="option"]').contains(pais).click();

  // Enviar el formulario
  cy.get('button[type="submit"]').click();
});

declare global {
  namespace Cypress {
    interface Chainable {
      registrarCandidato(params: RegistrarCandidatoParams): Chainable<void>;
    }
  }
}
