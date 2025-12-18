import { test, expect } from "@playwright/test";

test.describe("Projetos Board - A11y & Keyboard", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projetos");
  });

  test("deve mover projeto com Ctrl+ArrowRight", async ({ page }) => {
    const projectName = "Desenvolvimento de App";

    // open Manage Projects modal to have a predictable board instance
    await page.click('button:has-text("Gerenciar Projetos")');
    await page.getByRole('heading', { name: 'Gerenciar Projetos' }).waitFor({ timeout: 5000 });

    // within modal find a project card (prefer from Aberto column)
    let source = page.locator('.modal-dialog .kanban-column h3:has-text("Aberto")').locator('.project-card').first();
    if (!(await source.count())) {
      // fallback to any project inside modal
      source = page.locator('.modal-dialog .project-card').first();
    }

    // If still none, wait for any project-card inside modal
    if (!(await source.count())) {
      await page.waitForSelector('[data-testid="modal-content"] .project-card', { timeout: 10000 });
      source = page.locator('[data-testid="modal-content"] .project-card').first();
    }

    await expect(source).toBeVisible({ timeout: 10000 });
    await source.click();

    // press Ctrl+ArrowRight
    await page.keyboard.down("Control");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.up("Control");

    // expect it to appear in Andamento column
    await expect(page.locator('.modal-dialog .kanban-column h3:has-text("Andamento") >> .project-card')).toBeVisible({ timeout: 5000 });
  });

  test("atalho 'n' abre modal de criar projeto", async ({ page }) => {
    await page.keyboard.press("n");
    await expect(page.locator("text=Criar novo projeto")).toBeVisible({
      timeout: 2000,
    });
  });
});
