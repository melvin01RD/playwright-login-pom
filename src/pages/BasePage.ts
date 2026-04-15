import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage
 *
 * Abstract base class for all Page Objects.
 * Centralizes common interactions (navigation, waits, assertions)
 * and enforces a consistent structure across all page objects.
 *
 * Design Decision: Every page object MUST extend this class.
 * This ensures that common behavior (e.g., waitForPageLoad, assertTitle)
 * is never duplicated across pages.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ─── Navigation ────────────────────────────────────────────────────────────

  /**
   * Navigate to a given path relative to baseURL.
   * @param path - e.g. '/login'
   */
  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  /**
   * Wait for the page to reach 'load' network state.
   * Override in child classes for more specific conditions.
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('load');
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  /**
   * Assert the current page URL contains the expected path.
   * @param path - e.g. '/secure'
   */
  async assertUrlContains(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  /**
   * Assert the page title matches the expected string.
   * @param title - Expected page title
   */
  async assertPageTitle(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  // ─── Utility Helpers ───────────────────────────────────────────────────────

  /**
   * Get current page URL.
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Wait for a specific locator to be visible.
   * @param locator - Playwright Locator
   * @param timeout - Max wait time in ms (default: 5000)
   */
  async waitForVisible(locator: Locator, timeout = 5_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Take a screenshot with a descriptive name.
   * Useful for visual checkpoints in test reports.
   * @param name - Screenshot identifier
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `reports/screenshots/${name}.png`,
      fullPage: true,
    });
  }
}
