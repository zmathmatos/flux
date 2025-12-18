namespace KanbanFlow.Application.Features.Projetos.Queries;

using AutoMapper;
using MediatR;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Domain.Interfaces;

public class ObterProjetoPorIdQueryHandler : IRequestHandler<ObterProjetoPorIdQuery, ProjetoDto?>
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public ObterProjetoPorIdQueryHandler(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ProjetoDto?> Handle(ObterProjetoPorIdQuery request, CancellationToken cancellationToken)
    {
        var projeto = await _unitOfWork.Projetos.ObterComColunasAsync(request.Id);
        return projeto == null ? null : _mapper.Map<ProjetoDto>(projeto);
    }
}
