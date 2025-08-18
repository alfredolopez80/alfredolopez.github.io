import { test, expect } from '@playwright/test';

test('home renders and has hero + butterfly', async ({ page }) => {
  await page.goto('http://127.0.0.1:8080/');
  await expect(page.getByRole('heading', { name: /Alfredo/i })).toBeVisible();
  const butterfly = page.locator('#butterfly');
  await expect(butterfly).toBeVisible();
  const before = await page.evaluate(() => document.querySelector('.hero')?.getBoundingClientRect().top);
  await page.waitForTimeout(1000);
  const after = await page.evaluate(() => document.querySelector('.hero')?.getBoundingClientRect().top);
  expect(Math.abs((after ?? 0) - (before ?? 0))).toBeLessThan(2);
});
