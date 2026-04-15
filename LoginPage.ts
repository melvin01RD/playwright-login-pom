import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage — LMS Credit Core
 *
 * Page Object para el formulario de login en:
 * https://lms-credit-core-vercel.vercel.app/login
 *
 * El formulario es una SPA Next.js con:
 * - Campo: "Correo electrónico"  → input[type="email"]
 * - Campo: "Contraseña"          → input[type="password"]
 * - Botón:  "Entrar"             → button[type="submit"]
 *
 * NOTA SOBRE SELECTORES EN NEXT.JS:
 * Se usan selectores semánticos (role, type, placeholder) en lugar de IDs,
 * porque Next.js no garantiza IDs estables entre builds.
 * Esto sigue las mejores prácticas de Testing Library / Playwright.
 */
export class LoginPage extends BasePage {
  // ─── URL ───────────────────────────────────────────────────────────────────
  static readonly PATH = '/login';

  // ─── Locators ──────────────────────────────────────────────────────────────

  private get emailInput(): Locator {
    return this.page.locator('input[type="email"]');
  }

  private get passwordInput(): Locator {
    return this.page.locator('input[type="password"]');
  }

  /**
   * Botón "Entrar" — se localiza por role + nombre para
   * máxima resiliencia ante cambios de clase CSS.
   */
  private get submitButton(): Locator {
    return this.page.getByRole('button', { name: /entrar/i });
  }

  /**
   * Mensaje de error del formulario.
   * Cubre: toast de error, div[role="alert"], párrafos Tailwind de error.
   */
  private get errorMessage(): Locator {
    return this.page
      .locator('[role="alert"], .error-message, p.text-red-500, p.text-destructive')
      .first();
  }

  private get formHeading(): Locator {
    return this.page.getByRole('heading', { name: /iniciar sesión/i });
  }

  // ─── Navigation ────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.navigate(LoginPage.PATH);
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  /**
   * Acción compuesta: llena credenciales y hace submit.
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSubmit();
  }

  /**
   * Login exitoso — retorna DashboardPage (Fluent POM).
   */
  async loginSuccessfully(email: string, password: string) {
    await this.login(email, password);
    const { DashboardPage } = await import('./DashboardPage');
    const dashboard = new DashboardPage(this.page);
    await dashboard.waitForPageLoad();
    return dashboard;
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  async assertLoginFormVisible(): Promise<void> {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async assertErrorMessage(expectedText?: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    if (expectedText) {
      await expect(this.errorMessage).toContainText(expectedText);
    }
  }

  async assertStillOnLoginPage(): Promise<void> {
    await this.assertUrlContains(LoginPage.PATH);
  }

  async assertEmailIsEmpty(): Promise<void> {
    await expect(this.emailInput).toHaveValue('');
  }

  async assertPasswordIsEmpty(): Promise<void> {
    await expect(this.passwordInput).toHaveValue('');
  }

  async assertSubmitEnabled(): Promise<void> {
    await expect(this.submitButton).toBeEnabled();
  }
}
