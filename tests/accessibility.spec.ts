import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('public entry points have no detected WCAG A/AA violations', async ({ page }) => {
  for (const path of ['/', '/walkthroughs.html', '/validation.html', '/connected-case.html']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }
});
