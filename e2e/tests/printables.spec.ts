import { expect, test, type Page } from '@playwright/test';
import { DEMO, login } from './helpers';

declare global {
  interface Window {
    __printCalls?: number;
  }
}

/** The print dialog can't be driven headlessly: count calls instead. */
async function stubPrint(page: Page) {
  await page.addInitScript(() => {
    window.__printCalls = 0;
    window.print = () => {
      window.__printCalls = (window.__printCalls ?? 0) + 1;
    };
  });
}

async function expectPrintablePage(page: Page) {
  // Chrome-free: no app navigation on print pages.
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(0);
  await expect(page.getByText(/save as pdf/i).first()).toBeVisible();
  const questions = page.locator('[data-testid^="print-q-"]');
  await expect(questions.first()).toBeVisible();
  expect(await questions.count()).toBeGreaterThan(0);
  // Parents get the answer key by default, one answer per question.
  const key = page.getByRole('region', { name: 'Answer key' });
  await expect(key).toBeVisible();
  await expect(key.locator('[data-testid^="answer-"]')).toHaveCount(await questions.count());

  await page.getByRole('button', { name: 'Download PDF' }).click();
  expect(await page.evaluate(() => window.__printCalls)).toBe(1);

  await page.getByText('Include answer key').click();
  await expect(key).toHaveCount(0);
}

test('parent prints a worksheet and a mock test paper for a child', async ({ page }) => {
  await stubPrint(page);
  await login(page, DEMO.parent);
  await expect(page).toHaveURL(/\/parent/);
  await page
    .getByRole('link', { name: /view progress/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parent\/children\/[0-9a-f-]{36}$/);

  await page.getByRole('link', { name: 'Worksheets & papers' }).click();
  await expect(page).toHaveURL(/\/parent\/children\/[0-9a-f-]{36}\/printables$/);
  await expect(page.getByRole('heading', { name: 'Worksheets & papers' })).toBeVisible();
  const printablesUrl = page.url();

  // Chapter worksheet.
  await page
    .getByRole('link', { name: /^Chapter worksheet:/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parent\/print\/[0-9a-f-]{36}\/worksheet\?chapterId=/);
  await expectPrintablePage(page);
  await expect(page.getByText('Practice worksheet')).toBeVisible();

  // Mock test paper.
  await page.goto(printablesUrl);
  await page
    .getByRole('link', { name: /^Download PDF:/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parent\/print\/[0-9a-f-]{36}\/exam\/[0-9a-f-]{36}/);
  await expectPrintablePage(page);
  await expect(page.getByText('Mock test paper').first()).toBeVisible();
  await expect(
    page.getByText('Independent practice paper, not affiliated with any examination body').first(),
  ).toBeVisible();
});
