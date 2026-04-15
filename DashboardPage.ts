import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DashboardPage — LMS Credit Core
 *
 * Page Object del dashboard principal (/dashboard)
 * al que llega el usuario después de un login exitoso.
 *
 * En LMS Credit Core el dashboard incluye:
 * - Navegación lateral o superior con opciones de gestión
 * - Datos del usuario autenticado
 * - Opción de cerrar sesión (logout)
 */
export class DashboardPage extends BasePage {
  // ─── URL ───────────────────────────────────────────────────────────────────
  static readonly PATH = '/dashboard';

  // ─── Locators ──────────────────────────────────────────────────────────────

  /**
   * Elemento principal del dashboard.
   * Se usa 'main' como contenedor semántico — común en Next.js.
   */
  private get mainContent(): Locator {
    return this.page.locator('main');
  }

  /**
   * Botón o enlace de logout.
   * Puede ser un botón con texto "Cerrar sesión" o un ícono de salida.
   */
  private get logoutButton(): Locator {
    return this.page.getByRole('button', { name: /cerrar sesión|logout|salir/i });
  }

  /**
   * Navbar / sidebar de navegación.
   */
  private get navigation(): Locator {
    return this.page.locator('nav');
  }

  // ─── Navigation ────────────────────────────────────────────────────────────

  /**
   * Override: esperar a que el contenido principal del dashboard sea visible.
   */
  override async waitForPageLoad(): Promise<void> {
    await super.waitForPageLoad();
    // Esperar la URL del dashboard antes de continuar
    await this.page.waitForURL(/\/dashboard/, { timeout: 15_000 });
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * Cerrar sesión — retorna LoginPage (Fluent POM).
   */
  async logout() {
    await this.logoutButton.click();
    const { LoginPage } = await import('./LoginPage');
    const loginPage = new LoginPage(this.page);
    await loginPage.waitForPageLoad();
    return loginPage;
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  /**
   * Verificar que el usuario está en el dashboard.
   */
  async assertOnDashboard(): Promise<void> {
    await this.assertUrlContains(DashboardPage.PATH);
  }

  /**
   * Verificar que la navegación principal está visible
   * (indica que el usuario está autenticado).
   */
  async assertNavigationVisible(): Promise<void> {
    await expect(this.navigation).toBeVisible();
  }

  /**
   * Verificar que el botón de logout está visible.
   */
  async assertLogoutButtonVisible(): Promise<void> {
    await expect(this.logoutButton).toBeVisible();
  }
}
