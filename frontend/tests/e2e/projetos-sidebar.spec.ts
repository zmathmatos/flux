import { test, expect } from "@playwright/test";

test.describe("Projetos - sidebar integration", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projetos");
  });

  test("novo projeto aparece no sidebar e abre no board", async ({ page }) => {
    const name = `proj-e2e-${Date.now()}`;
    // open modal
    await page.click('button:has-text("Novo Projeto")');
    await page.fill('input[placeholder="Nome do projeto"]', name);
    await page.click('button:has-text("Criar")');

    // project should appear in sidebar
    await expect(page.locator(`aside button:has-text("${name}")`)).toBeVisible({ timeout: 3000 });

    // click sidebar entry
    await page.click(`aside button:has-text("${name}")`);

    // board header should show project name
    await expect(page.locator('h2:has-text("' + name + '")')).toBeVisible({ timeout: 3000 });
  });
});