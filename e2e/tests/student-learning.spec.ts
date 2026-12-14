import { expect, test } from '@playwright/test';
import { answerVisibleQuestion, openChildProfile } from './helpers';

test('student opens a lesson, practices, sees an explanation, and the parent gate protects leaving', async ({
  page,
}) => {
  await openChildProfile(page);
  await expect(page.getByText(/Asha/).first()).toBeVisible();

  // Learn: subject → chapter → lesson
  await page.goto('/student/learn');
  await page
    .getByRole('link', { name: /Mathematics/ })
    .first()
    .click();
  await page.locator('a[href^="/student/chapter/"]').first().click();
  await page.locator('a[href^="/student/lesson/"]').first().click();
  await expect(page.locator('.rich-text').first()).toBeVisible();

  // Practice: start a mixed session and answer one question
  await page.goto('/student/practice');
  // Quick start cards: Weak topics, Mixed practice, Challenge mode — each with a "Start" button.
  await page.getByRole('button', { name: 'Start', exact: true }).nth(1).click();
  await expect(page).toHaveURL(/\/student\/practice\/[0-9a-f-]{36}/);
  await answerVisibleQuestion(page);
  await page.getByRole('button', { name: /^check/i }).click();
  await expect(page.getByText(/correct: great work|not quite|partly right/i)).toBeVisible();

  // Parent gate: wrong password keeps the student in their profile
  await page
    .getByRole('button', { name: /parent area/i })
    .filter({ visible: true })
    .first()
    .click();
  await page.getByRole('textbox', { name: /parent password/i }).fill('wrong-password');
  await page.getByRole('button', { name: /^continue$/i }).click();
  await expect(page.getByText(/isn’t right/i)).toBeVisible();
});
