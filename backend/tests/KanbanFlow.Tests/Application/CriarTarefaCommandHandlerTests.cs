namespace KanbanFlow.Tests.Application;

using Xunit;
using FluentAssertions;
using Moq;
using AutoMapper;
using KanbanFlow.Application.Features.Tarefas.Commands;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Application.Mappings;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Enums;
using KanbanFlow.Domain.Interfaces;

public class CriarTarefaCommandHandlerTests
{
    private readonly Mock<IUnitOfWork> _unitOfWorkMock;
    private readonly IMapper _mapper;

    public CriarTarefaCommandHandlerTests()
    {
        _unitOfWorkMock = new Mock<IUnitOfWork>();
        
        var config = new MapperConfiguration(cfg =>
        {
            cfg.AddProfile<MappingProfile>();
        });
        _mapper = config.CreateMapper();
    }

    [Fact]
    public async Task Handle_DeveCriarTarefaComSucesso()
    {
        var colunaId = Guid.NewGuid();
        var command = new CriarTarefaCommand
        {
            Titulo = "Nova Tarefa",
            Descricao = "Descrição",
            Prioridade = (int)PrioridadeTarefa.Alta,
            ColunaId = colunaId
        };

        var tarefasMock = new Mock<ITarefaRepository>();
        tarefasMock.Setup(x => x.ObterPorColunaAsync(colunaId))
            .ReturnsAsync(new List<Tarefa>());
        tarefasMock.Setup(x => x.AdicionarAsync(It.IsAny<Tarefa>()))
            .ReturnsAsync((Tarefa t) => t);

        _unitOfWorkMock.Setup(x => x.Tarefas).Returns(tarefasMock.Object);
        _unitOfWorkMock.Setup(x => x.SalvarAlteracoesAsync()).ReturnsAsync(1);

        var handler = new CriarTarefaCommandHandler(_unitOfWorkMock.Object, _mapper);

        var result = await handler.Handle(command, CancellationToken.None);

        result.Should().NotBeNull();
        result.Titulo.Should().Be("Nova Tarefa");
        result.Descricao.Should().Be("Descrição");
        result.Prioridade.Should().Be((int)PrioridadeTarefa.Alta);
        result.ColunaId.Should().Be(colunaId);
        result.Ordem.Should().Be(0);
    }

    [Fact]
    public async Task Handle_DeveDefinirOrdemCorreta_QuandoExistemTarefas()
    {
        var colunaId = Guid.NewGuid();
        var command = new CriarTarefaCommand
        {
            Titulo = "Nova Tarefa",
            ColunaId = colunaId
        };

        var tarefasExistentes = new List<Tarefa>
        {
            new() { Id = Guid.NewGuid(), Ordem = 0, ColunaId = colunaId, Titulo = "T1" },
            new() { Id = Guid.NewGuid(), Ordem = 1, ColunaId = colunaId, Titulo = "T2" },
            new() { Id = Guid.NewGuid(), Ordem = 2, ColunaId = colunaId, Titulo = "T3" }
        };

        var tarefasMock = new Mock<ITarefaRepository>();
        tarefasMock.Setup(x => x.ObterPorColunaAsync(colunaId))
            .ReturnsAsync(tarefasExistentes);
        tarefasMock.Setup(x => x.AdicionarAsync(It.IsAny<Tarefa>()))
            .ReturnsAsync((Tarefa t) => t);

        _unitOfWorkMock.Setup(x => x.Tarefas).Returns(tarefasMock.Object);
        _unitOfWorkMock.Setup(x => x.SalvarAlteracoesAsync()).ReturnsAsync(1);

        var handler = new CriarTarefaCommandHandler(_unitOfWorkMock.Object, _mapper);

        var result = await handler.Handle(command, CancellationToken.None);

        result.Ordem.Should().Be(3);
    }
}
