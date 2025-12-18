import { test, expect } from "@playwright/test";

test.describe("Projetos Board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projetos");
  });

  test("deve mover projeto entre colunas por drag & drop", async ({ page }) => {
    await expect(page.locator("h3:has-text(\"Aberto\")")).toBeVisible();
    await expect(page.locator("h3:has-text(\"Andamento\")")).toBeVisible();

    // pick a source from 'Aberto' column, otherwise use first project card
    let source = page.locator('.kanban-column h3:has-text("Aberto")').locator('.project-card').first();
    if (!(await source.count())) {
      source = page.locator('.project-card').first();
    }
    const target = page.locator('.kanban-column h3:has-text("Andamento")').first();

    // Ensure source exists
    await expect(source).toBeVisible({ timeout: 5000 });

    // Drag and drop
    await source.dragTo(target);

    // Assert at least one project card is now visible in Andamento
    await expect(page.locator(`.kanban-column h3:has-text("Andamento") >> .project-card`)).toBeVisible({ timeout: 5000 });
  });
});
