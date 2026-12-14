import { expect, test } from '@playwright/test';
import { DEMO, login } from './helpers';

test('admin browses the question bank, previews a question and sees the review queue', async ({
  page,
}) => {
  await login(page, DEMO.admin);
  await expect(page).toHaveURL(/\/admin/);
  await page.goto('/admin/questions');
  const firstRow = page
    .locator('a[href^="/admin/questions/"]')
    .filter({ hasNotText: /new/i })
    .first();
  await expect(firstRow).toBeVisible();
  await firstRow.click();
  await expect(page).toHaveURL(/\/admin\/questions\/[0-9a-f-]{36}/);
  await expect(page.getByText(/version/i).first()).toBeVisible();
  await page.goto('/admin/exam-templates');
  await expect(page.locator('a[href^="/admin/exam-templates/"]').first()).toBeVisible();
  await page.goto('/admin/review');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('parents cannot reach the admin area', async ({ page }) => {
  await login(page, DEMO.parent);
  await expect(page).toHaveURL(/\/parent/);
  await page.goto('/admin');
  await expect(page).not.toHaveURL(/\/admin/);
});
