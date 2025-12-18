namespace KanbanFlow.Tests.Infrastructure;

using Xunit;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Infrastructure.Data;
using KanbanFlow.Infrastructure.Repositories;

public class TarefaRepositoryTests
{
    private ApplicationDbContext CriarContexto()
    {
        var options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        return new ApplicationDbContext(options);
    }

    [Fact]
    public async Task ObterPorColunaAsync_DeveRetornarTarefasOrdenadas()
    {
        using var context = CriarContexto();
        var repository = new TarefaRepository(context);

        var colunaId = Guid.NewGuid();
        var tarefas = new[]
        {
            new Tarefa { Id = Guid.NewGuid(), Titulo = "T3", Ordem = 2, ColunaId = colunaId },
            new Tarefa { Id = Guid.NewGuid(), Titulo = "T1", Ordem = 0, ColunaId = colunaId },
            new Tarefa { Id = Guid.NewGuid(), Titulo = "T2", Ordem = 1, ColunaId = colunaId }
        };

        await context.Tarefas.AddRangeAsync(tarefas);
        await context.SaveChangesAsync();

        var resultado = await repository.ObterPorColunaAsync(colunaId);

        resultado.Should().HaveCount(3);
        resultado.First().Titulo.Should().Be("T1");
        resultado.Last().Titulo.Should().Be("T3");
    }

    [Fact]
    public async Task PesquisarAsync_DeveFiltrarPorTexto()
    {
        using var context = CriarContexto();
        var repository = new TarefaRepository(context);

        var projetoId = Guid.NewGuid();
        var colunaId = Guid.NewGuid();

        var projeto = new Projeto { Id = projetoId, Nome = "Projeto", UsuarioId = Guid.NewGuid() };
        var coluna = new Coluna { Id = colunaId, Nome = "Coluna", ProjetoId = projetoId, Ordem = 0 };

        await context.Projetos.AddAsync(projeto);
        await context.Colunas.AddAsync(coluna);
        await context.SaveChangesAsync();

        var tarefas = new[]
        {
            new Tarefa { Id = Guid.NewGuid(), Titulo = "Implementar API", ColunaId = colunaId, Ordem = 0 },
            new Tarefa { Id = Guid.NewGuid(), Titulo = "Criar testes", ColunaId = colunaId, Ordem = 1 },
            new Tarefa { Id = Guid.NewGuid(), Titulo = "Implementar frontend", ColunaId = colunaId, Ordem = 2 }
        };

        await context.Tarefas.AddRangeAsync(tarefas);
        await context.SaveChangesAsync();

        var resultado = await repository.PesquisarAsync(projetoId, "Implementar");

        resultado.Should().HaveCount(2);
        resultado.Should().OnlyContain(t => t.Titulo.Contains("Implementar"));
    }
}
