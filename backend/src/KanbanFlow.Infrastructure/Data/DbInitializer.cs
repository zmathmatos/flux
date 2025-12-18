namespace KanbanFlow.Infrastructure.Data;

using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Enums;
using KanbanFlow.Application.Interfaces;

public static class DbInitializer
{
    public static async Task SeedAsync(ApplicationDbContext context, IPasswordService passwordService)
    {
        if (context.Usuarios.Any())
            return;

        var usuario = new Usuario
        {
            Id = Guid.NewGuid(),
            Nome = "Usuário Demonstração",
            Email = "demo@kanbanflow.com",
            SenhaHash = passwordService.HashPassword("Demo@123"),
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        context.Usuarios.Add(usuario);
        await context.SaveChangesAsync();

        var projeto = new Projeto
        {
            Id = Guid.NewGuid(),
            Nome = "Projeto Exemplo",
            Descricao = "Este é um projeto de exemplo para demonstração do KanbanFlow",
            UsuarioId = usuario.Id,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        context.Projetos.Add(projeto);
        await context.SaveChangesAsync();

        var colunaBacklog = new Coluna
        {
            Id = Guid.NewGuid(),
            Nome = "Backlog",
            Ordem = 0,
            ProjetoId = projeto.Id,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        var colunaEmProgresso = new Coluna
        {
            Id = Guid.NewGuid(),
            Nome = "Em Progresso",
            Ordem = 1,
            ProjetoId = projeto.Id,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        var colunaConcluido = new Coluna
        {
            Id = Guid.NewGuid(),
            Nome = "Concluído",
            Ordem = 2,
            ProjetoId = projeto.Id,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        context.Colunas.AddRange(colunaBacklog, colunaEmProgresso, colunaConcluido);
        await context.SaveChangesAsync();

        var tarefas = new[]
        {
            new Tarefa
            {
                Id = Guid.NewGuid(),
                Titulo = "Configurar ambiente de desenvolvimento",
                Descricao = "Instalar todas as dependências necessárias",
                Ordem = 0,
                Prioridade = PrioridadeTarefa.Alta,
                ColunaId = colunaConcluido.Id,
                CriadoEm = DateTime.UtcNow,
                AtualizadoEm = DateTime.UtcNow
            },
            new Tarefa
            {
                Id = Guid.NewGuid(),
                Titulo = "Implementar drag and drop",
                Descricao = "Adicionar funcionalidade de arrastar e soltar tarefas",
                Ordem = 0,
                Prioridade = PrioridadeTarefa.Alta,
                ColunaId = colunaEmProgresso.Id,
                CriadoEm = DateTime.UtcNow,
                AtualizadoEm = DateTime.UtcNow
            },
            new Tarefa
            {
                Id = Guid.NewGuid(),
                Titulo = "Adicionar testes unitários",
                Descricao = "Criar testes para componentes principais",
                Ordem = 0,
                Prioridade = PrioridadeTarefa.Media,
                ColunaId = colunaBacklog.Id,
                CriadoEm = DateTime.UtcNow,
                AtualizadoEm = DateTime.UtcNow
            },
            new Tarefa
            {
                Id = Guid.NewGuid(),
                Titulo = "Documentar API",
                Descricao = "Criar documentação completa da API",
                Ordem = 1,
                Prioridade = PrioridadeTarefa.Baixa,
                ColunaId = colunaBacklog.Id,
                CriadoEm = DateTime.UtcNow,
                AtualizadoEm = DateTime.UtcNow
            }
        };

        context.Tarefas.AddRange(tarefas);
        await context.SaveChangesAsync();
    }
}
