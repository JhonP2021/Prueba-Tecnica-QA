export class RegistroPage {
  private baseUrl = '/auth/autoregister/controlled/acd482b6-ed6e-4665-9962-bab18f64e602';
  private formSelector = 'form';
  private firstNameSelector = 'form input[name="firstName"]';
  private lastNameSelector = 'form input[name="lastName"]';
  private emailSelector = 'form input[name="email"]';
  private countryDropdownButtonText = 'País de residencia';
  private registerButtonText = 'Registrarse';

  /**
   * Navega a la URL del formulario de registro
   */
  visitar(): void {
    cy.visit(this.baseUrl);
    cy.get(this.formSelector, { timeout: 10000 }).should('be.visible');
  }

  /**
   * Llena el campo de nombre
   * @param nombre - El nombre a ingresar
   */
  llenarNombre(nombre: string): void {
    cy.get(this.firstNameSelector).first().clear().type(nombre);
  }

  /**
   * Llena el campo de apellido
   * @param apellido - El apellido a ingresar
   */
  llenarApellido(apellido: string): void {
    cy.get(this.lastNameSelector).first().clear().type(apellido);
  }

  /**
   * Llena el campo de email
   * @param email - El email a ingresar
   */
  llenarEmail(email: string): void {
    cy.get(this.emailSelector).first().clear().type(email);
  }

  /**
   * Selecciona una opción del dropdown de país
   * El select está oculto (aria-hidden="true") pero Cypress puede interactuar con él
   * @param pais - El país a seleccionar (texto visible, ej: "Colombia")
   */
  seleccionarPais(pais: string): void {
    // Primero hacer click en el botón visible para activar el componente
    cy.contains('button', this.countryDropdownButtonText).click();
    // Luego usar el select nativo oculto con force:true
    cy.get('select[aria-hidden="true"]').first().select(pais, { force: true });
  }

  /**
   * Envía el formulario haciendo click en el botón submit
   * Busca el botón por texto "Ingresar"
   */
  enviarFormulario(): void {
    cy.contains('button', 'Ingresar').click();
  }

  /**
   * Verifica que la URL haya cambiado y no contenga "autoregister"
   */
  verificarRedirectAlDashboard(): void {
    cy.url({ timeout: 10000 }).should('not.include', 'autoregister');
  }
}
