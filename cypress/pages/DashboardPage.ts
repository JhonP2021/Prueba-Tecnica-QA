export class DashboardPage {
  private teleworkCardSelector = 'text:contains("Teletrabajo")';
  private irAEvaluacionButtonSelector = 'button:contains("Ir a la evaluación")';
  private drawerSelector = 'div[role="dialog"]';
  private drawerFooterSelector = 'div[data-slot="drawer-footer"]';
  private iniciarEnDrawerButtonSelector = 'div[data-slot="drawer-footer"] button:contains("Iniciar")';
  private dialogSelector = 'div[role="alertdialog"]';
  private confirmarButtonInDialogSelector = 'div[role="alertdialog"] button:contains("Iniciar")';
  private cancelarButtonSelector = 'button:contains("Cancelar")';

  /**
   * Verifica que exista la card de Teletrabajo con el estado "SIN INICIAR"
   */
  verificarDashboard(): void {
    cy.contains('Teletrabajo').should('be.visible');
    cy.contains('SIN INICIAR').should('be.visible');
  }

  /**
   * Hace click en el botón "Ir a la evaluación" dentro de la card de Teletrabajo
   */
  irAEvaluacion(): void {
    cy.contains('Ir a la evaluación').click();
  }

  /**
   * Espera a que aparezca el drawer y hace click en el botón "Iniciar"
   * dentro de data-slot="drawer-footer"
   */
  clickIniciarEnDrawer(): void {
    cy.contains('button', 'Iniciar', { timeout: 15000 }).first().click({ force: true });
  }

  /**
   * Hace click en el botón "Iniciar" del dialog de confirmación
   * Usa la clase px-5 que es única del botón del dialog
   */
  confirmarInicioEnDialog(): void {
    cy.contains('button', 'Cancelar', { timeout: 15000 }).should('be.visible');
    cy.get('button.px-5').filter(':contains("Iniciar")').click({ force: true });
  }

  /**
   * Maneja el loop de reintentos para iniciar el test
   * La plataforma puede mostrar el drawer y dialog múltiples veces antes de entrar al test
   */
  iniciarTestConReintentos(): void {
    const intentarIniciar = (intentos: number) => {
      if (intentos === 0) return;

      // Verificar si ya están cargadas las preguntas
      cy.get('button[role="radio"]', { timeout: 5000 }).then(($el) => {
        if ($el.length > 0) {
          cy.log('✓ Test ya está cargado, saliendo del loop de reintentos');
          return;
        }

        // Si aparece el drawer con Iniciar, hacer click
        cy.get('body').then(($body) => {
          if ($body.find('div.flex-col-reverse button').length > 0) {
            cy.log(`🔄 Intento ${4 - intentos}/3: Re-iniciando test`);
            cy.get('div.flex-col-reverse').contains('button', 'Iniciar').click({ force: true });
            cy.wait(2000);
            intentarIniciar(intentos - 1);
          }
        });
      });
    };

    intentarIniciar(3);
  }

  /**
   * Cancela el dialog de confirmación
   */
  cancelarDialog(): void {
    cy.get(this.dialogSelector).should('be.visible');
    cy.get(this.cancelarButtonSelector).click();
  }

  /**
   * Espera a que aparezca el contenido del test
   */
  esperarCargaDelTest(): void {
    cy.get('button[role="radio"]', { timeout: 20000 }).should('be.visible');
  }
}
