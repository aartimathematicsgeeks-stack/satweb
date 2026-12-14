import { expect, test } from '@playwright/test';

test('a new parent registers, consents and creates a child profile', async ({ page }) => {
  const email = `e2e-${Date.now()}@example.test`;
  await page.goto('/register/parent');
  await page.getByRole('textbox', { name: /^your name/i }).fill('E2E Parent');
  await page.getByRole('textbox', { name: /^email/i }).fill(email);
  await page.getByRole('textbox', { name: /^password/i }).fill('E2eParent12345');
  await page.getByRole('combobox', { name: /^country/i }).selectOption('IN');
  for (const box of await page.getByRole('checkbox').all()) {
    const label = (await box.getAttribute('aria-label')) ?? '';
    if (!/tips|news/i.test(label)) await box.check();
  }
  await page.getByRole('button', { name: /create account|sign up|register|get started/i }).click();
  await expect(page).toHaveURL(/\/parent/, { timeout: 30_000 });

  await page
    .getByRole('link', { name: /add (your )?(a )?child/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parent\/children\/new/);
  await page.getByRole('textbox', { name: /^nickname/i }).fill('Riya');
  const selects = page.locator('select');
  for (let i = 0; i < (await selects.count()); i++) {
    const s = selects.nth(i);
    if (!(await s.inputValue())) {
      const values = await s
        .locator('option')
        .evaluateAll((os) => os.map((o) => (o as HTMLOptionElement).value).filter(Boolean));
      const v = values.find((x) => /5/.test(x)) ?? values[0];
      if (v) await s.selectOption(v);
    }
  }
  await page
    .getByRole('button', { name: /create|save|add/i })
    .last()
    .click();
  await expect(page.getByText('Riya').first()).toBeVisible({ timeout: 20_000 });
});
