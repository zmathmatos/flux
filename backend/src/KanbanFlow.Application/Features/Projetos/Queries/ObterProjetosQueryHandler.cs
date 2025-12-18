namespace KanbanFlow.Application.Features.Projetos.Queries;

using AutoMapper;
using MediatR;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Domain.Interfaces;

public class ObterProjetosQueryHandler : IRequestHandler<ObterProjetosQuery, IEnumerable<ProjetoDto>>
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public ObterProjetosQueryHandler(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<IEnumerable<ProjetoDto>> Handle(ObterProjetosQuery request, CancellationToken cancellationToken)
    {
        var projetos = await _unitOfWork.Projetos.ObterPorUsuarioAsync(request.UsuarioId);
        return _mapper.Map<IEnumerable<ProjetoDto>>(projetos);
    }
}
