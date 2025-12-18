import { test, expect } from "@playwright/test";

test.describe("Gerenciar Projetos (modal)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projetos");
  });

  test("abre modal e move projeto por drag & drop", async ({ page }) => {
    const projectName = "Desenvolvimento de App";

    // Open modal
    await page.click('button:has-text("Gerenciar Projetos")');
    // espera o título do modal (heading) em vez de simples texto ambíguo
    await expect(page.getByRole('heading', { name: 'Gerenciar Projetos' })).toBeVisible();

    // pick any project card in the modal and move it to the Andamento column
    let source = page.locator('[data-testid="modal-content"] .project-card').first();
    // debug: if no project-card, dump modal HTML to help diagnose
    if (!(await source.count())) {
      const html = await page.locator('[data-testid="modal-content"]').innerHTML();
      console.log('modal html:', html.slice(0, 2000));
    }
    await expect(source).toBeVisible({ timeout: 5000 });

    const target = page.locator('[data-testid="modal-content"] .kanban-column:has-text("Andamento")').first();
    await source.dragTo(target);

    // Try to detect a toast indicating move (optional)
    await page.locator('text=Projeto movido para Andamento').first().waitFor({ timeout: 3000 }).catch(()=>{});

    // Ensure at least one project card now exists in Andamento column within the modal
    await expect(page.locator('[data-testid="modal-content"] .kanban-column:has-text("Andamento") >> .project-card')).toBeVisible({ timeout: 3000 });
  });
});