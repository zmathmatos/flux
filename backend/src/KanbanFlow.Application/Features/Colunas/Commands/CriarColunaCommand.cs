namespace KanbanFlow.Application.Features.Colunas.Commands;

using MediatR;
using KanbanFlow.Application.DTOs;

public class CriarColunaCommand : IRequest<ColunaDto>
{
    public string Nome { get; set; } = string.Empty;
    public Guid ProjetoId { get; set; }
}
