/**
 * Test Data — LMS Credit Core
 *
 * Centralizes all test data in one place.
 * This avoids "magic strings" scattered across test files.
 *
 * IMPORTANT: In production/CI, credentials must come from
 * environment variables or a secrets manager, NEVER hardcoded.
 *
 * Usage with env vars:
 *   email:    process.env.TEST_EMAIL    ?? 'fallback@test.com'
 *   password: process.env.TEST_PASSWORD ?? 'fallback'
 */

export const VALID_CREDENTIALS = {
  email: process.env.TEST_EMAIL ?? 'operador.prueba@lmscredit.com',
  password: process.env.TEST_PASSWORD ?? 'Operador2024!',
} as const;

export const INVALID_CREDENTIALS = {
  wrongPassword: {
    email: 'operador.prueba@lmscredit.com',
    password: 'WrongPassword123',
  },
  wrongEmail: {
    email: 'noexiste@test.com',
    password: 'Breathofthewild2024@@',
  },
  bothWrong: {
    email: 'fake@fake.com',
    password: 'fakepassword123',
  },
  emptyEmail: {
    email: '',
    password: 'Breathofthewild2024@@',
  },
  emptyPassword: {
    email: 'operador.prueba@lmscredit.com',
    password: '',
  },
  bothEmpty: {
    email: '',
    password: '',
  },
  invalidEmailFormat: {
    email: 'esto-no-es-un-email',
    password: 'cualquierpassword',
  },
  sqlInjection: {
    email: "' OR '1'='1' --",
    password: "' OR '1'='1",
  },
  xssAttempt: {
    email: '<script>alert("xss")</script>@test.com',
    password: 'anypassword',
  },
} as const;

export const EXPECTED_MESSAGES = {
  invalidCredentials: 'Credenciales inválidas',
  emptyFieldEmail: 'El correo es requerido',
  emptyFieldPassword: 'La contraseña es requerida',
} as const;

export const ROUTES = {
  login: '/login',
  dashboard: '/dashboard',
} as const;
