import { test, expect } from '@playwright/test';

test('főoldal címe teStoreBe', async ({ page }) => {
  await page.goto('http://szit.hu/m/testorebe/');
  await expect(page.locator('app-home')).toContainText('teStoreBe');
});

test('Belépés', async ({ page }) => {
  await page.goto('http://szit.hu/m/testorebe/');
  await page.getByRole('link', { name: 'Belépés' }).click();
  await page.getByRole('textbox', { name: 'Felhasználónév' }).click();
  await page.getByRole('textbox', { name: 'Felhasználónév' }).fill('admin');
  await page.getByRole('textbox', { name: 'Felhasználónév' }).press('Tab');
  await page.getByRole('textbox', { name: 'Jelszó' }).fill('titok');
  await page.getByRole('button', { name: 'Belépés' }).click();
  await expect(page.getByRole('heading')).toContainText('Termékek');
});