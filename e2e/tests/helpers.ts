import { expect, type Page } from '@playwright/test';

export const DEMO = {
  parent: { email: 'parent@demo.test', password: 'DemoParent123' },
  admin: { email: 'admin@demo.test', password: 'DemoAdmin123' },
  reviewer: { email: 'reviewer@demo.test', password: 'DemoReviewer123' },
};

export async function login(page: Page, who: { email: string; password: string }) {
  await page.goto('/login');
  // Log-in starts with "Who is logging in?"; the email form is the same for everyone.
  await page.getByText('Parent log in').click();
  await page.getByRole('textbox', { name: /^email/i }).fill(who.email);
  await page.getByRole('textbox', { name: /^password/i }).fill(who.password);
  await page.getByRole('button', { name: /^(sign in|log in)$/i }).click();
}

/** Parent signs in and opens the first child's learning profile. */
export async function openChildProfile(page: Page) {
  await login(page, DEMO.parent);
  await expect(page).toHaveURL(/\/parent/);
  await page
    .getByRole('button', { name: /open learning profile/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/student$/);
}

/** Answers whatever question is on screen with a syntactically valid response. */
export async function answerVisibleQuestion(page: Page) {
  const radio = page.getByRole('radio');
  const checkbox = page.getByRole('checkbox');
  const text = page.getByRole('textbox');
  if (await radio.count()) await radio.first().click();
  else if (await checkbox.count()) await checkbox.first().click();
  else if (await text.count()) await text.first().fill('1');
}
