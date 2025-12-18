namespace KanbanFlow.Application.Features.Projetos.Queries;

using MediatR;
using KanbanFlow.Application.DTOs;

public class ObterProjetosQuery : IRequest<IEnumerable<ProjetoDto>>
{
    public Guid UsuarioId { get; set; }
}
