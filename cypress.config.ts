import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://candidato.evaluar.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 60000,
    pageLoadTimeout: 60000,
    video: true,
    screenshotOnRunFailure: true,
    specPattern: 'cypress/e2e/**/*.cy.ts',
    blockHosts: ['sentry.io', 'plausible.io'],
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
