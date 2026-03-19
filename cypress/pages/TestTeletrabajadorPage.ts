export class TestTeletrabajadorPage {
  private radioButtonSelector = 'button[role="radio"]';
  private navButtonSelector = 'button[class*="nav-button"]';
  private completionMessageSelector = 'text:contains("completada")';
  private modalSelector = 'div[role="dialog"]';
  private ratingSelector = 'button[data-value="8"]';
  private reviewTextareaSelector = 'textarea';
  private submitButtonSelector = 'button:contains("Enviar")';

  /**
   * Selecciona la primera opción (primer radio button) de la pregunta actual
   * Reintenta el click si la opción no quedó seleccionada
   */
  seleccionarPrimeraOpcion(): void {
    cy.get('button[role="radio"][data-state="unchecked"]', { timeout: 30000 })
      .first()
      .click({ force: true })
    
    // Si no quedó checked, reintentar hasta 3 veces
    cy.get('body').then(() => {
      const intentarSeleccionar = () => {
        cy.get('button[role="radio"][data-state="checked"]').then($checked => {
          if ($checked.length === 0) {
            cy.get('button[role="radio"][data-state="unchecked"]')
              .first()
              .click({ force: true })
          }
        })
      }
      intentarSeleccionar()
      cy.wait(300)
      intentarSeleccionar()
    })

    cy.get('button[role="radio"][data-state="checked"]', { timeout: 10000 })
      .should('exist')
  }

  /**
   * Hace click en el botón de navegación (siguiente) que contiene la clase "nav-button"
   */
  clickSiguiente(): void {
    cy.get('button[class*="nav-button"]').last()
      .should('not.be.disabled', { timeout: 10000 })
      .click({ force: true });
    cy.wait(1000);
  }

  /**
   * Responde todas las preguntas del test
   * @param total - Número total de preguntas (por defecto 11)
   */
  responderTodasLasPreguntas(total: number = 11): void {
    for (let i = 1; i <= total; i++) {
      cy.log(`Pregunta ${i}/${total}`);
      this.seleccionarPrimeraOpcion();
      cy.wait(500);
      if (i < total) {
        this.clickSiguiente();
        cy.wait(1000);
      }
    }
    cy.log('Haciendo click en Finalizar...');
    cy.wait(1000);
    cy.get('button[class*="nav-button"]').last().click({ force: true });
  }

  /**
   * Verifica que el test haya sido completado
   */
  verificarTestCompletado(): void {
    cy.url().should('not.include', 'test', { timeout: 15000 });
  }

  /**
   * Maneja el modal de calificación si aparece
   * Selecciona puntuación 8, escribe una reseña y envía
   */
  manejarModalCalificacion(): void {
    cy.get('body').then($body => {
      if ($body.find('textarea').length > 0) {
        cy.log('Modal de calificación detectado');
        // Seleccionar puntuación 8
        cy.contains('8').click();
        // Escribir reseña en el textarea
        cy.get('textarea').type('Excelente proceso de evaluación, muy bien estructurado.');
        // Hacer click en Enviar
        cy.contains('button', 'Enviar').click();
        cy.log('Modal de calificación completado');
      }
    });
  }

  /**
   * Verifica que la evaluación haya sido finalizada en el dashboard
   */
  verificarEvaluacionFinalizada(): void {
    // Verificar que no esté en "SIN INICIAR"
    cy.contains('SIN INICIAR').should('not.exist');

    // O verificar que esté en "COMPLETADA" o similar
    cy.contains(/completada|finalizada|terminada/i).should('exist');
  }

  /**
   * Completa el flujo completo: responde preguntas, maneja modal y verifica finalización
   */
  completarTestCompleto(totalPreguntas: number = 11): void {
    this.responderTodasLasPreguntas(totalPreguntas);
    cy.wait(1000); // Esperar a que aparezca el modal si existe
    this.manejarModalCalificacion();
    this.verificarTestCompletado();
  }
}
