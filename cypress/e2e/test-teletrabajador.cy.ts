import { RegistroPage } from '../pages/RegistroPage';
import { DashboardPage } from '../pages/DashboardPage';
import { TestTeletrabajadorPage } from '../pages/TestTeletrabajadorPage';
import { faker } from '@faker-js/faker';

describe('Escenario 2 - Completar el Test Teletrabajador', () => {
  let registroPage: RegistroPage;
  let dashboardPage: DashboardPage;
  let testPage: TestTeletrabajadorPage;
  let candidatData: {
    firstName: string;
    lastName: string;
    email: string;
    pais: string;
  };

  beforeEach(() => {
    // Instanciar Page Objects
    registroPage = new RegistroPage();
    dashboardPage = new DashboardPage();
    testPage = new TestTeletrabajadorPage();

    // Generar datos dinámicos únicos
    candidatData = {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: `candidato_${Date.now()}_${Math.random().toString(36).substr(2, 9)}@mailinator.com`,
      pais: 'Colombia',
    };

    cy.log(`📋 Datos del candidato generados: ${candidatData.email}`);
  });

  it('Debería completar el flujo completo: registro + test teletrabajador', () => {
    // ========== PASO 1: REGISTRO DEL CANDIDATO ==========
    cy.log('🚀 Iniciando registro del candidato');

    registroPage.visitar();
    cy.log('✓ Página de registro visitada');

    registroPage.llenarNombre(candidatData.firstName);
    cy.get('input[name="firstName"]').should('have.value', candidatData.firstName);
    cy.log(`✓ Nombre completado: ${candidatData.firstName}`);

    registroPage.llenarApellido(candidatData.lastName);
    cy.get('input[name="lastName"]').should('have.value', candidatData.lastName);
    cy.log(`✓ Apellido completado: ${candidatData.lastName}`);

    registroPage.llenarEmail(candidatData.email);
    cy.get('input[name="email"]').should('have.value', candidatData.email);
    cy.log(`✓ Email completado: ${candidatData.email}`);

    registroPage.seleccionarPais(candidatData.pais);
    cy.log(`✓ País seleccionado: ${candidatData.pais}`);

    registroPage.enviarFormulario();
    cy.log('📤 Formulario enviado');

    // Esperar a que la URL cambie (no el autoregister)
    registroPage.verificarRedirectAlDashboard();
    cy.url().should('not.include', 'autoregister');
    cy.log('✓ Redirección al dashboard verificada');

    // ========== PASO 2: VERIFICAR DASHBOARD ==========
    cy.log('📊 Verificando dashboard del candidato');

    dashboardPage.verificarDashboard();
    cy.log('✓ Dashboard verificado - Card de Teletrabajo visible');

    // ========== PASO 3: NAVEGAR A LA EVALUACIÓN ==========
    cy.log('🎯 Iniciando evaluación de Teletrabajo');

    // Paso 1: Ir a la evaluación
    dashboardPage.irAEvaluacion();
    cy.log('✓ Click en "Ir a la evaluación" completado');
    cy.wait(1500);

    // Paso 2: Click en Iniciar del drawer
    dashboardPage.clickIniciarEnDrawer();
    cy.log('✓ Click en "Iniciar" del drawer completado');
    cy.wait(1500);

    // Paso 3: Confirmar en el dialog
    dashboardPage.confirmarInicioEnDialog();
    cy.log('✓ Confirmación completada en el dialog');

    // Paso 4: Esperar que cargue el test
    cy.get('button[role="radio"]', { timeout: 30000 }).should('exist');
    cy.log('✓ Test cargado - Preguntas visibles');
    cy.wait(2000);

    // ========== PASO 7: RESPONDER TODAS LAS PREGUNTAS ==========
    cy.log('📝 Respondiendo las 11 preguntas del test');

    const totalPreguntas = 11;
    for (let i = 1; i <= totalPreguntas; i++) {
      cy.log(`  Pregunta ${i}/${totalPreguntas}`);

      testPage.seleccionarPrimeraOpcion();
      cy.wait(500);

      if (i < totalPreguntas) {
        testPage.clickSiguiente();
        cy.get('button[role="radio"]', { timeout: 15000 }).should('exist');
      } else {
        // Pregunta 11: hacer click en Finalizar
        cy.log('Finalizando test...');
        cy.wait(1000);
        cy.get('button[class*="nav-button"]').last().click({ force: true });
      }
    }

    cy.log('✓ Las 11 preguntas han sido respondidas');

    // ========== PASO 8: VERIFICAR FINALIZACIÓN ==========
    cy.log('✅ Verificando finalización del test');

    testPage.verificarTestCompletado();
    cy.log('✓ Test marcado como completado');

    // ========== PASO 9: RETORNAR AL DASHBOARD Y VERIFICAR ==========
    cy.log('🔄 Retornando al dashboard para verificar estado final');

    // Navegar al dashboard
    cy.wait(2000);
    cy.intercept('GET', '**/nps-candidate/**').as('modalCalificacion');
    cy.visit('/');
    cy.log('✓ Navegando al dashboard');

    // Esperar que cargue el modal de calificación
    cy.wait('@modalCalificacion', { timeout: 20000 });
    cy.wait(2000);

    // Cerrar modal haciendo click fuera
    cy.get('body').click(0, 0);
    cy.wait(1000);

    // Click en pestaña Finalizadas
    cy.contains('Finalizadas').click();

    // Verificar que Teletrabajo aparece en finalizadas
    cy.contains('Teletrabajo').should('be.visible');
    cy.log('✓ Evaluación Teletrabajo verificada como finalizada');

    // ========== FINALIZACIÓN ==========
    cy.log('🎉 FLUJO COMPLETO FINALIZADO EXITOSAMENTE');
    cy.log(`📊 Candidato: ${candidatData.email}`);
  });
});
