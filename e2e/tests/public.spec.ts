import { expect, test } from '@playwright/test';

test.describe('Public website @mobile', () => {
  test('home communicates the offer with clear calls to action', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(
      page.getByRole('link', { name: /get started|start free|sign up/i }).first(),
    ).toBeVisible();
    await expect(page).toHaveTitle(/SATGenius/);
  });

  test('pricing shows live plans in the launch currency', async ({ page }) => {
    await page.goto('/pricing');
    await expect(page.getByText(/\$\s?[\d,]+/).first()).toBeVisible();
  });

  test('the Digital SAT guide explains the test with an independence disclaimer', async ({
    page,
  }) => {
    await page.goto('/digital-sat');
    await expect(page.getByRole('heading', { name: /The Digital SAT, explained/ })).toBeVisible();
    await expect(page.getByText(/not affiliated/i).first()).toBeVisible();
  });

  test('legal pages show the effective date, company and contact email', async ({ page }) => {
    for (const path of ['/privacy', '/terms']) {
      await page.goto(path);
      await expect(page.getByText(/^Effective /).first()).toBeVisible();
      await expect(
        page.getByRole('link', { name: 'aartimathematicsgeeks@gmail.com' }).first(),
      ).toBeVisible();
      await expect(page.getByText(/Mathematics Geek/).first()).toBeVisible();
      await expect(page.getByText(/draft/i)).toHaveCount(0);
    }
  });
});
