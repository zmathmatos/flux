import { test, expect } from "@playwright/test";

test.describe("Projetos - atalhos de coluna", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projetos");
  });

  test("aperte 'c' para abrir modal de criar coluna", async ({ page }) => {
    // use sidebar to set the project context
    // click the first project entry in the sidebar submenu (fallback to avoid relying on exact name)
    await page.waitForSelector('aside .mt-2 button', { timeout: 5000 });
    await page.click('aside .mt-2 button');

    // press 'c' to open the add-column modal
    await page.keyboard.press('c');

    await expect(page.getByRole('heading', { name: 'Adicionar Coluna' })).toBeVisible({ timeout: 2000 });
  });
});
