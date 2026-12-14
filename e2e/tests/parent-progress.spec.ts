import { expect, test } from '@playwright/test';
import { DEMO, login } from './helpers';

test('parent reviews a child’s honest progress and recommendations', async ({ page }) => {
  await login(page, DEMO.parent);
  await expect(page).toHaveURL(/\/parent/);
  await page
    .getByRole('link', { name: /view progress/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parent\/children\/[0-9a-f-]{36}/);
  await expect(page.getByText(/level/i).first()).toBeVisible();
  await expect(page.getByText(/recommend|next step|suggest/i).first()).toBeVisible();
});
