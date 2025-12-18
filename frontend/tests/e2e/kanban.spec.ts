import { test, expect } from "@playwright/test";

test.describe("Autenticação", () => {
  test("deve exibir página de login", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("h2")).toContainText("Entrar na sua conta");
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test("deve exibir erro com credenciais inválidas", async ({ page }) => {
    await page.goto("/login");
    await page.fill('input[type="email"]', "invalido@teste.com");
    await page.fill('input[type="password"]', "senhaerrada");
    await page.click('button[type="submit"]');
    // app mostra um toast de erro genérico quando as credenciais são inválidas
    await expect(page.locator('text=Erro ao fazer login')).toBeVisible({
      timeout: 5000,
    });
  });

  test("deve fazer login com sucesso", async ({ page }) => {
    await page.goto("/login");
    await page.fill('input[type="email"]', "demo@kanbanflow.com");
    await page.fill('input[type="password"]', "Demo@123");
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL("/projetos", { timeout: 10000 });
  });
});

test.describe("Kanban Board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.fill('input[type="email"]', "demo@kanbanflow.com");
    await page.fill('input[type="password"]', "Demo@123");
    await page.click('button[type="submit"]');
    await page.waitForURL("/projetos");
  });

  test("deve exibir lista de projetos", async ({ page }) => {
    // cabeçalho da página /projetos
    await expect(page.getByRole('heading', { name: 'Projetos' })).toBeVisible();
    // projeto de exemplo do mock (submenu)
    await expect(page.locator("aside .mt-2 button")).toBeVisible();
  });

  test("deve navegar para board do projeto", async ({ page }) => {
    await page.waitForSelector('aside .mt-2 button', { timeout: 5000 });
    await page.click('aside .mt-2 button');
    await expect(page.getByRole('heading', { name: /\w+/ })).toBeVisible();
    await expect(page.locator("text=Em Aberto")).toBeVisible({ timeout: 10000 });
    await expect(page.locator("text=Em Andamento")).toBeVisible();
    await expect(page.locator("text=Concluído")).toBeVisible();
  });

  test("deve criar nova coluna", async ({ page }) => {
    await page.waitForSelector('aside .mt-2 button', { timeout: 5000 });
    await page.click('aside .mt-2 button');
    await page.click("text=Nova Coluna");
    await page.fill('input[placeholder="Ex: Em Revisão"]', "Testes");
    await page.click('button:has-text("Adicionar")');
    await expect(page.locator("text=Testes")).toBeVisible({ timeout: 5000 });
  });

  test("deve criar nova tarefa", async ({ page }) => {
    await page.waitForSelector('aside .mt-2 button', { timeout: 5000 });
    await page.click('aside .mt-2 button');
    await page.waitForSelector("text=Em Aberto", { timeout: 10000 });
    const addButton = page.locator('button[title="Adicionar tarefa"]').first();
    await addButton.click();
    await page.fill('input[placeholder="Nome da tarefa"]', "Nova Tarefa E2E");
    await page.fill('textarea[placeholder="Detalhes da tarefa..."]', "Descrição da tarefa de teste").catch(()=>{});
    await page.selectOption('select', "2");
    await page.click('button:has-text("Criar")');
    await expect(page.locator("text=Nova Tarefa E2E")).toBeVisible({
      timeout: 5000,
    });
  });
});
