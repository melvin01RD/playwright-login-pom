import { test, expect } from '../fixtures/pages.fixture';
import {
  VALID_CREDENTIALS,
  INVALID_CREDENTIALS,
  EXPECTED_MESSAGES,
  ROUTES,
} from '../utils/testData';

/**
 * Login Test Suite — LMS Credit Core
 * AUT: https://lms-credit-core-vercel.vercel.app/login
 *
 * Cobertura:
 * ✅ Renderizado del formulario
 * ✅ Login exitoso + redirección al dashboard
 * ✅ Credenciales inválidas (password incorrecto, email incorrecto, ambos)
 * ✅ Campos vacíos (email, password, ambos)
 * ✅ Formato de email inválido
 * ✅ Seguridad básica: SQL injection, XSS
 * ✅ Protección de ruta /dashboard sin autenticación
 *
 * Tags:
 * @smoke      — Camino crítico, siempre se ejecuta (rápido)
 * @regression — Cobertura completa, se ejecuta en CI
 */

test.describe('LMS Credit Core — Login', () => {

  // ─── Renderizado ───────────────────────────────────────────────────────────

  test.describe('Renderizado del formulario', () => {

    test('debe mostrar el formulario de login completo @smoke', async ({ loginPage }) => {
      await loginPage.assertLoginFormVisible();
    });

    test('debe estar en la URL /login @smoke', async ({ loginPage }) => {
      await loginPage.assertUrlContains(ROUTES.login);
    });

    test('debe tener el botón "Entrar" habilitado por defecto @regression', async ({ loginPage }) => {
      await loginPage.assertSubmitEnabled();
    });

  });

  // ─── Login Exitoso ─────────────────────────────────────────────────────────

  test.describe('Login exitoso', () => {

    test('debe redirigir al dashboard con credenciales válidas @smoke', async ({ loginPage }) => {
      const dashboard = await loginPage.loginSuccessfully(
        VALID_CREDENTIALS.email,
        VALID_CREDENTIALS.password,
      );

      await dashboard.assertOnDashboard();
    });

    test('debe mostrar el dashboard con navegación visible post-login @regression', async ({ loginPage }) => {
      const dashboard = await loginPage.loginSuccessfully(
        VALID_CREDENTIALS.email,
        VALID_CREDENTIALS.password,
      );

      await dashboard.assertNavigationVisible();
    });

  });

  // ─── Credenciales Inválidas ────────────────────────────────────────────────

  test.describe('Credenciales inválidas', () => {

    test('debe mostrar error con contraseña incorrecta @smoke', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.wrongPassword.email,
        INVALID_CREDENTIALS.wrongPassword.password,
      );

      await loginPage.assertErrorMessage();
      await loginPage.assertStillOnLoginPage();
    });

    test('debe mostrar error con email no registrado @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.wrongEmail.email,
        INVALID_CREDENTIALS.wrongEmail.password,
      );

      await loginPage.assertErrorMessage();
      await loginPage.assertStillOnLoginPage();
    });

    test('debe mostrar error con email y contraseña incorrectos @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.bothWrong.email,
        INVALID_CREDENTIALS.bothWrong.password,
      );

      await loginPage.assertErrorMessage();
      await loginPage.assertStillOnLoginPage();
    });

  });

  // ─── Campos Vacíos ─────────────────────────────────────────────────────────

  test.describe('Validación de campos vacíos', () => {

    test('no debe permitir login con email vacío @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.emptyEmail.email,
        INVALID_CREDENTIALS.emptyEmail.password,
      );

      // La app debe rechazar email vacío — o HTML5 validation previene el submit
      await loginPage.assertStillOnLoginPage();
    });

    test('no debe permitir login con contraseña vacía @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.emptyPassword.email,
        INVALID_CREDENTIALS.emptyPassword.password,
      );

      await loginPage.assertStillOnLoginPage();
    });

    test('no debe permitir login con ambos campos vacíos @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.bothEmpty.email,
        INVALID_CREDENTIALS.bothEmpty.password,
      );

      await loginPage.assertStillOnLoginPage();
    });

  });

  // ─── Validación de Formato ─────────────────────────────────────────────────

  test.describe('Validación de formato de email', () => {

    test('debe rechazar un email con formato inválido @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.invalidEmailFormat.email,
        INVALID_CREDENTIALS.invalidEmailFormat.password,
      );

      // El navegador (HTML5) o la app deben rechazar el formato inválido
      await loginPage.assertStillOnLoginPage();
    });

  });

  // ─── Seguridad ─────────────────────────────────────────────────────────────

  test.describe('Pruebas de seguridad', () => {

    test('debe manejar un intento de SQL injection de forma segura @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.sqlInjection.email,
        INVALID_CREDENTIALS.sqlInjection.password,
      );

      // El usuario NO debe ser redirigido al dashboard
      await loginPage.assertStillOnLoginPage();
    });

    test('debe manejar un intento de XSS de forma segura @regression', async ({ loginPage }) => {
      await loginPage.login(
        INVALID_CREDENTIALS.xssAttempt.email,
        INVALID_CREDENTIALS.xssAttempt.password,
      );

      await loginPage.assertStillOnLoginPage();
    });

    test('debe redirigir al login al acceder a /dashboard sin autenticación @regression', async ({ loginPage, page }) => {
      // Intentar acceso directo al dashboard sin estar autenticado
      await page.goto('/dashboard');

      // La app debe proteger la ruta y redirigir al login
      await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
    });

  });

});

