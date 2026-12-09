import { test, expect } from '@playwright/test';

test('all five projects expose Watch, Try, and Evidence destinations', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('#work');
  await expect(work.getByRole('heading', { level: 3 })).toHaveCount(5);
  for (const name of ['Watch', 'Try', 'Evidence']) {
    await expect(work.getByRole('link', { name: new RegExp('^' + name + ':') })).toHaveCount(5);
  }
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('keyboard users can skip navigation and reach all section destinations', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  const nav = page.getByRole('navigation', { name: 'Primary navigation' });
  for (const [name, hash] of [['Work', '#work'], ['Approach', '#approach'], ['Connect', '#contact']]) {
    await nav.getByRole('link', { name, exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(hash + '$'));
  }
});
