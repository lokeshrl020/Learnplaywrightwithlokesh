import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('My Actions')).toBeVisible();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications').click();
  await page.getByRole('listitem').filter({ hasText: /^Skills$/ }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form input').click();
  await page.locator('form input').fill('Playwright+javascript api');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('div').filter({ hasText: /^AdminQualifications$/ })).toBeVisible();
});