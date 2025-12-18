namespace KanbanFlow.Application.Features.Tarefas.Commands;

using MediatR;
using KanbanFlow.Application.DTOs;

public class CriarTarefaCommand : IRequest<TarefaDto>
{
    public string Titulo { get; set; } = string.Empty;
    public string? Descricao { get; set; }
    public int Prioridade { get; set; }
    public Guid ColunaId { get; set; }
}
