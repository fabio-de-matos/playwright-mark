import { test, expect } from '@playwright/test';

test('Deve validar o título da página', async ({ page }) => {
  await page.goto('http://127.0.0.1:8080/');
  await expect(page).toHaveTitle(/suas tarefas/);
  await expect(page).toHaveTitle('Gerencie suas tarefas com Mark L');
});