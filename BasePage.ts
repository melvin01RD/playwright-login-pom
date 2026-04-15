import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage

 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ─── Navegacion ────────────────────────────────────────────────────────────

  /**
  
   * @param path - e.g. '/login'
   */
  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }


  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('load');
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  /**

   * @param path - 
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
  
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**

   * @param locator -
   * @param timeout - Max wait time in ms (default: 5000)
   */
  async waitForVisible(locator: Locator, timeout = 5_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**

   * @param name - Screenshot identifier
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({
      path: `reports/screenshots/${name}.png`,
      fullPage: true,
    });
  }
}
