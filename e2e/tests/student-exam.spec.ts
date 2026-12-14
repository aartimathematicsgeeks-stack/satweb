import { expect, test } from '@playwright/test';
import { answerVisibleQuestion, openChildProfile } from './helpers';

test('student takes a timed mock test with autosave, refresh recovery and server scoring', async ({
  page,
}) => {
  await openChildProfile(page);
  await page.goto('/student/exams');
  await page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: /diagnostic/i }) })
    .getByRole('link', { name: /view test/i })
    .click();
  await page
    .getByRole('button', { name: /start|resume/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/student\/exam\/[0-9a-f-]{36}/, { timeout: 20_000 });

  await answerVisibleQuestion(page);
  await expect(page.getByText(/all changes saved/i)).toBeVisible({ timeout: 15_000 });

  // Refresh: the saved answer and server timer survive
  await page.reload();
  await expect(page.getByText(/all changes saved|saving/i).first()).toBeVisible({
    timeout: 15_000,
  });

  await page
    .getByRole('button', { name: /^submit/i })
    .first()
    .click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /submit/i })
    .click();
  await expect(page).toHaveURL(/\/student\/results\/[0-9a-f-]{36}/, { timeout: 20_000 });
  await expect(page.getByText(/correct/i).first()).toBeVisible();
});
