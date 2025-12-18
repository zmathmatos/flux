namespace KanbanFlow.Application.Features.Projetos.Queries;

using MediatR;
using KanbanFlow.Application.DTOs;

public class ObterProjetoPorIdQuery : IRequest<ProjetoDto?>
{
    public Guid Id { get; set; }
}
