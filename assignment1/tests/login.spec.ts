import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {
  test('successful login redirects to dashboard @smoke', async ({ page }): Promise<void> => {
    const loginPage: LoginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/.*dashboard\/index/);
  });

  test('failed login with wrong password shows error message', async ({ page }): Promise<void> => {
    const loginPage: LoginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'wrongPassword123');

    const errorText: string = await loginPage.getErrorMessage();
    expect(errorText).toBe('Invalid credentials');
  });
});
