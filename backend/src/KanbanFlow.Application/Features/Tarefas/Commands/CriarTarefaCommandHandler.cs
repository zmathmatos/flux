namespace KanbanFlow.Application.Features.Tarefas.Commands;

using AutoMapper;
using MediatR;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Enums;
using KanbanFlow.Domain.Interfaces;

public class CriarTarefaCommandHandler : IRequestHandler<CriarTarefaCommand, TarefaDto>
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public CriarTarefaCommandHandler(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<TarefaDto> Handle(CriarTarefaCommand request, CancellationToken cancellationToken)
    {
        var tarefas = await _unitOfWork.Tarefas.ObterPorColunaAsync(request.ColunaId);
        var proximaOrdem = tarefas.Any() ? tarefas.Max(t => t.Ordem) + 1 : 0;

        var tarefa = new Tarefa
        {
            Id = Guid.NewGuid(),
            Titulo = request.Titulo,
            Descricao = request.Descricao,
            Prioridade = (PrioridadeTarefa)request.Prioridade,
            ColunaId = request.ColunaId,
            Ordem = proximaOrdem,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        await _unitOfWork.Tarefas.AdicionarAsync(tarefa);
        await _unitOfWork.SalvarAlteracoesAsync();

        return _mapper.Map<TarefaDto>(tarefa);
    }
}
