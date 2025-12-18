namespace KanbanFlow.Tests.Domain;

using Xunit;
using FluentAssertions;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Enums;

public class TarefaTests
{
    [Fact]
    public void Tarefa_DeveCriarComPropriedadesCorretas()
    {
        var tarefaId = Guid.NewGuid();
        var colunaId = Guid.NewGuid();
        
        var tarefa = new Tarefa
        {
            Id = tarefaId,
            Titulo = "Tarefa Teste",
            Descricao = "Descrição teste",
            Ordem = 0,
            Prioridade = PrioridadeTarefa.Alta,
            ColunaId = colunaId,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        tarefa.Id.Should().Be(tarefaId);
        tarefa.Titulo.Should().Be("Tarefa Teste");
        tarefa.Descricao.Should().Be("Descrição teste");
        tarefa.Ordem.Should().Be(0);
        tarefa.Prioridade.Should().Be(PrioridadeTarefa.Alta);
        tarefa.ColunaId.Should().Be(colunaId);
    }

    [Theory]
    [InlineData(PrioridadeTarefa.Baixa)]
    [InlineData(PrioridadeTarefa.Media)]
    [InlineData(PrioridadeTarefa.Alta)]
    [InlineData(PrioridadeTarefa.Urgente)]
    public void Tarefa_DeveAceitarTodasPrioridades(PrioridadeTarefa prioridade)
    {
        var tarefa = new Tarefa
        {
            Id = Guid.NewGuid(),
            Titulo = "Tarefa",
            Prioridade = prioridade,
            ColunaId = Guid.NewGuid()
        };

        tarefa.Prioridade.Should().Be(prioridade);
    }
}
