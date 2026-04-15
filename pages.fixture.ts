import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

/**
 * Custom Fixtures — LMS Credit Core
 *
 * Playwright fixtures extienden el objeto `test` base para inyectar
 * Page Objects pre-inicializados directamente en los tests.
 *
 * WHY FIXTURES?
 * Sin fixtures, cada test necesitaría instanciar manualmente los page objects.
 * Los fixtures eliminan esa repetición y centralizan setup/teardown.
 *
 * HOW TO USE:
 * Importar `test` y `expect` desde este archivo en vez de @playwright/test.
 *
 * @example
 * import { test, expect } from '../fixtures/pages.fixture';
 *
 * test('login test', async ({ loginPage }) => {
 *   await loginPage.goto();
 * });
 */

type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

export const test = base.extend<PageFixtures>({
  // Fixture: loginPage
  // Navega automáticamente a /login antes de cada test.
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  // Fixture: dashboardPage
  // No navega automáticamente — los tests llegan aquí vía loginPage.loginSuccessfully()
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },
});

export { expect } from '@playwright/test';
