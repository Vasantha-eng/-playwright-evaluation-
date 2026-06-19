import { Page, Locator } from '@playwright/test';

export class EmployeeListPage {
  private readonly page: Page;
  private readonly employeeNameInput: Locator;
  private readonly searchButton: Locator;
  private readonly addButton: Locator;
  private readonly tableRows: Locator;
  private readonly recordsFoundText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.employeeNameInput = page.locator('.oxd-autocomplete-wrapper input').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
    this.recordsFoundText = page.locator('.orangehrm-horizontal-padding span').last();
  }

  public async searchByEmployeeName(name: string): Promise<void> {
    await this.employeeNameInput.click();
    await this.employeeNameInput.pressSequentially(name, { delay: 100 });
    await this.page.locator('.oxd-autocomplete-option').first().waitFor({ state: 'visible' });
    await this.page.locator('.oxd-autocomplete-option').first().click();
    await this.searchButton.click();
  }

  public async clickAdd(): Promise<void> {
    await this.addButton.click();
  }

  public async getRecordsFoundText(): Promise<string> {
    const text: string | null = await this.recordsFoundText.textContent();
    return text?.trim() ?? '';
  }

  public async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  public async getAllEmployeeNames(): Promise<string[]> {
    const rowCount: number = await this.tableRows.count();
    const names: string[] = [];
    for (let i = 0; i < rowCount; i++) {
      const nameCell: Locator = this.tableRows.nth(i).locator('.oxd-table-cell').nth(2);
      const name: string | null = await nameCell.textContent();
      names.push(name?.trim() ?? '');
    }
    return names;
  }
}
