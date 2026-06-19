import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';

test.describe('Employee search', () => {
  test('search employee from PIM and validate employee list', async ({ page }): Promise<void> => {
    const loginPage: LoginPage = new LoginPage(page);
    const dashboardPage: DashboardPage = new DashboardPage(page);
    const employeeListPage: EmployeeListPage = new EmployeeListPage(page);

    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await expect(page).toHaveURL(/.*dashboard\/index/);

    await dashboardPage.navigateToPIM();
    await expect(page).toHaveURL(/.*viewEmployeeList/);

    const searchTerm: string = 'Amelia';
    await employeeListPage.searchByEmployeeName(searchTerm);

    const recordsFound: string = await employeeListPage.getRecordsFoundText();
    expect(recordsFound).toMatch(/\(\d+\) Record(s)? Found/);

    const rowCount: number = await employeeListPage.getRowCount();
    expect(rowCount).toBeGreaterThan(0);

    const employeeNames: string[] = await employeeListPage.getAllEmployeeNames();
    expect(employeeNames.length).toBe(rowCount);

    for (const name of employeeNames) {
      expect(name).not.toBe('');
    }
  });
});
