import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  private readonly page: Page;
  private readonly dashboardHeader: Locator;
  private readonly pimMenuItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardHeader = page.locator('h6', { hasText: 'Dashboard' });
    this.pimMenuItem = page.getByRole('link', { name: 'PIM' });
  }

  public async isDashboardLoaded(): Promise<boolean> {
    return this.dashboardHeader.isVisible();
  }

  public async navigateToPIM(): Promise<void> {
    await this.pimMenuItem.click();
  }
}
