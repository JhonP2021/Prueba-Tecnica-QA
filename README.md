# Proyecto QA Automation - Evaluar.com

## Descripción

Suite de automatización E2E para la plataforma de evaluación remota **Evaluar.com**. Este proyecto automatiza los flujos críticos de registro de candidatos y completación de evaluaciones de Teletrabajo mediante Cypress con TypeScript.

**Flujos Automatizados:**
- ✅ Autoregistro de candidatos
- ✅ Navegación al test de evaluación
- ✅ Completación de 11 preguntas del test
- ✅ Manejo de modal de calificación
- ✅ Verificación de estado final en dashboard

## Tecnologías

- **Cypress** 12+ - Framework E2E moderno y confiable
- **TypeScript** - Tipado estático para código mantenible
- **@faker-js/faker** - Generación de datos dinámicos y únicos
- **Node.js** - Runtime de JavaScript
- **Radix UI** - Componentes accesibles (bajo la interfaz)

## Prerrequisitos

- **Node.js** >= 16
- **npm** >= 8
- Acceso a https://candidato.evaluar.com
- Email temporal para pruebas (Mailinator)

## Instalación

```bash
# Clonar o descargar el proyecto
cd /Users/jhonpatino/Documents/PRUEBA\ QA\ EVALUAR/TEST

# Instalar dependencias
npm install

# Instalar dependencias de desarrollo opcionales
npm install --save-dev cypress-real-events
```

## Configuración

### URL Base
La URL base está configurada en `cypress.config.ts`:
```typescript
baseUrl: "https://candidato.evaluar.com"
```

### Timeouts Globales
- **defaultCommandTimeout**: 60 segundos
- **pageLoadTimeout**: 60 segundos

### Video y Screenshots
- Videos habilitados para todas las pruebas
- Screenshots automáticos en fallos

## Ejecución

### Modo Interactivo (Recomendado para desarrollo)
```bash
npx cypress open
```
Abre la interfaz gráfica de Cypress donde puedes:
- Seleccionar navegadores
- Ver pruebas en tiempo real
- Usar DevTools integrado
- Hacer debugging visual

### Modo Headless (CI/CD)
```bash
# Ejecutar todos los tests
npx cypress run

# Ejecutar solo tests E2E
npx cypress run --spec "cypress/e2e/**/*.cy.ts"

# Ejecutar test específico
npx cypress run --spec "cypress/e2e/test-teletrabajador.cy.ts"

# Ejecutar con navegador específico
npx cypress run --browser chrome
npx cypress run --browser firefox
```

### Opciones útiles
```bash
# Modo watch (reejecutar en cambios)
npx cypress run --watch

# Con reporte HTML
npx cypress run --reporter html

# Especificar ruta de output
npx cypress run --config-file cypress.config.ts
```

## Estructura del Proyecto

```
cypress/
├── e2e/                           # Tests E2E
│   ├── autoregistro.cy.ts        # Test 1: Solo registro de candidato
│   └── test-teletrabajador.cy.ts # Test 2: Registro + completar test
│
├── pages/                         # Page Objects (POM)
│   ├── RegistroPage.ts           # Interacciones con página de registro
│   ├── DashboardPage.ts          # Interacciones con dashboard
│   └── TestTeletrabajadorPage.ts # Interacciones con test de preguntas
│
├── fixtures/                      # Datos de prueba
│   └── candidato.json            # Datos de candidato de ejemplo
│
├── support/                       # Comandos y configuraciones
│   ├── commands.ts               # Comandos Cypress personalizados
│   ├── e2e.ts                    # Hooks globales
│   └── index.ts                  # Importaciones globales
│
└── config/
    └── tsconfig.json             # Configuración TypeScript

├── cypress.config.ts             # Configuración principal de Cypress
├── package.json                  # Dependencias del proyecto
└── README.md                     # Este archivo
```

## Page Object Model (POM)

El proyecto utiliza el patrón **Page Object Model** para mantener el código limpio y reutilizable.

### RegistroPage.ts
Maneja todas las interacciones con la página de autoregistro:
```typescript
visitar()                  // Navega a /auth/autoregister/...
llenarNombre(nombre)       // Completa campo de nombre
llenarApellido(apellido)   // Completa campo de apellido
llenarEmail(email)         // Completa campo de email
seleccionarPais(pais)      // Selecciona país del dropdown
enviarFormulario()         // Envía el formulario
verificarRedirectAlDashboard() // Verifica redirección exitosa
```

### DashboardPage.ts
Maneja navegación y apertura de evaluaciones:
```typescript
verificarDashboard()             // Verifica que dashboard está cargado
irAEvaluacion()                 // Click en "Ir a la evaluación"
clickIniciarEnDrawer()          // Click en "Iniciar" del drawer
confirmarInicioEnDialog()       // Click en "Iniciar" del diálogo
esperarCargaDelTest()           // Espera a que las preguntas carguen
```

### TestTeletrabajadorPage.ts
Maneja la interacción con las preguntas y test:
```typescript
seleccionarPrimeraOpcion()      // Selecciona primera opción con reintentos
clickSiguiente()                // Navega a siguiente pregunta
responderTodasLasPreguntas()    // Completa las 11 preguntas
manejarModalCalificacion()      // Maneja modal de calificación
verificarTestCompletado()       // Verifica que test finalizó
```

## Tests Disponibles

### 1. autoregistro.cy.ts
**Propósito**: Validar flujo de registro de candidatos

**Pasos**:
1. Visita página de registro
2. Completa nombre, apellido, email
3. Selecciona país (Colombia)
4. Envía formulario
5. Verifica redirección al dashboard

**Datos dinámicos**: Email único con timestamp

---

### 2. test-teletrabajador.cy.ts
**Propósito**: Validar flujo completo de registro + completación de test

**Pasos**:
1. Registra nuevo candidato
2. Verifica dashboard
3. Navega a evaluación de Teletrabajo
4. Abre test (drawer + dialog)
5. Responde 11 preguntas
6. Verifica en pestaña "Finalizadas"

**Datos dinámicos**: Todos los campos de registro generados con Faker.js

---

## Estrategias de Selectores

El proyecto utiliza múltiples estrategias para seleccionar elementos de manera confiable:

| Estrategia | Ejemplo | Uso |
|-----------|---------|-----|
| Por rol | `[role="radio"]` | Componentes Radix UI |
| Por atributo | `[name="firstName"]` | Inputs de formulario |
| Por data-state | `[data-state="unchecked"]` | Estados Radix UI |
| Por texto | `cy.contains('Enviar')` | Botones dinámicos |
| Por clase | `[class*="nav-button"]` | Elementos sin IDs |
| Por selector compuesto | `button[class*="nav-button"]` | Mayor especificidad |

## Manejo de Radix UI

El proyecto utiliza componentes Radix UI que requieren consideraciones especiales:

**Problemas comunes y soluciones:**
- ✅ **pointer-events: none**: Usar `{ force: true }` en clicks
- ✅ **Radio buttons dinámicos**: Filtrar por `[data-state="unchecked"]`
- ✅ **Selects ocultos**: Usar `.first()` con `.select(value, { force: true })`
- ✅ **Estados componentes**: Validar cambio de `data-state` tras interacción

## Datos de Prueba

### Generación de Datos
Los tests usan **Faker.js** para generar datos únicos en cada ejecución:

```typescript
const candidatData = {
  firstName: faker.person.firstName(),        // Nombre aleatorio
  lastName: faker.person.lastName(),          // Apellido aleatorio
  email: `candidato_${Date.now()}_${Math.random().toString(36).substr(2, 9)}@mailinator.com`,
  pais: 'Colombia'                            // País fijo
};
```

### Email Temporal
Se utiliza **Mailinator** para emails de prueba. No se requiere confirmación.

## Troubleshooting

### Problema: Timeout esperando elementos
**Solución**: Aumentar timeout en command timeout de cypress.config.ts o en el selector específico

```typescript
cy.get('selector', { timeout: 60000 }).should('exist')
```

### Problema: Click no funciona en modal
**Solución**: Usar `{ force: true }` debido a pointer-events: none

```typescript
cy.get('button').click({ force: true })
```

### Problema: Radio button no se selecciona
**Solución**: Filtrar por `[data-state="unchecked"]` y reintentar

```typescript
cy.get('button[role="radio"][data-state="unchecked"]').first().click({ force: true })
```

### Problema: Test timeout en paso del test
**Solución**: Aumentar esperas entre clicks y validar que opciones están realmente seleccionadas

## Contribución

Para añadir nuevos tests:

1. Crear nuevo archivo en `cypress/e2e/`
2. Crear Page Objects en `cypress/pages/` si es necesario
3. Seguir nomenclatura: `describe` > `beforeEach` > `it`
4. Usar `cy.log()` para documentar pasos
5. Usar Page Objects, no selectores directos

## CI/CD

Para integrar en pipeline CI/CD:

```bash
# Instalar dependencias
npm ci

# Ejecutar tests
npm run test:e2e

# O con variables de entorno
API_BASE_URL=https://candidato.evaluar.com npm run test:e2e
```

## Reportes

Cypress genera automáticamente:
- 📹 Videos en `cypress/videos/`
- 🖼️ Screenshots en `cypress/screenshots/`
- 📋 Logs en la consola

## Soporte

Para más información sobre Cypress:
- Documentación oficial: https://docs.cypress.io
- Ejemplos: https://github.com/cypress-io/cypress-example-kitchensink

---

**Última actualización**: 19 de marzo de 2026
