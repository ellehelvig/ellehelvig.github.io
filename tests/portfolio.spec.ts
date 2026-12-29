import { test, expect } from '@playwright/test';

test('all six projects expose walkthrough, execution-mode, and evidence destinations', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('#work');
  await expect(work.getByRole('heading', { level: 3 })).toHaveCount(6);
  for (const [name, count] of [['Walkthrough', 6], ['Evidence', 6], ['Run locally', 4], ['Try in browser', 2]] as const) {
    await expect(work.getByRole('link', { name: new RegExp('^' + name + ':') })).toHaveCount(count);
  }
  const guides = await work.getByRole('link', { name: /^Walkthrough:/ }).evaluateAll(links => links.map(link => link.getAttribute('href')));
  for (const guide of guides) {
    await page.goto(guide!);
    const article = page.locator(new URL(page.url()).hash);
    await expect(article.getByRole('heading', { name: 'What it does', exact: true })).toBeVisible();
    await expect(article.getByRole('heading', { name: 'Key lesson', exact: true })).toBeVisible();
    await expect(article.getByRole('heading', { name: 'Limits', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'What was tested and what remains unverified', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Validation and limits', exact: true })).toBeVisible();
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

test('the connected case reaches all four steps without horizontal overflow', async ({ page }) => {
  await page.goto('/');
  await page.locator('.hero').getByRole('link', { name: 'connected case' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const steps = page.getByRole('navigation', { name: 'Steps in the case' }).getByRole('link');
  await expect(steps).toHaveCount(4);
  for (const hash of await steps.evaluateAll(links => links.map(link => link.getAttribute('href')!))) {
    await expect(page.locator(hash).getByRole('heading', { level: 2 })).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
