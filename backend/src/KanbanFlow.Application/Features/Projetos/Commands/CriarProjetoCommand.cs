namespace KanbanFlow.Application.Features.Projetos.Commands;

using MediatR;
using KanbanFlow.Application.DTOs;

public class CriarProjetoCommand : IRequest<ProjetoDto>
{
    public string Nome { get; set; } = string.Empty;
    public string? Descricao { get; set; }
    public Guid UsuarioId { get; set; }
}
