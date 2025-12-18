namespace KanbanFlow.Application.Features.Tarefas.Commands;

using MediatR;

public class MoverTarefaCommand : IRequest<Unit>
{
    public Guid TarefaId { get; set; }
    public Guid NovaColunaId { get; set; }
    public int NovaOrdem { get; set; }
}
