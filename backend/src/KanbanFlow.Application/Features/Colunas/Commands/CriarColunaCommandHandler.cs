namespace KanbanFlow.Application.Features.Colunas.Commands;

using AutoMapper;
using MediatR;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Interfaces;

public class CriarColunaCommandHandler : IRequestHandler<CriarColunaCommand, ColunaDto>
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public CriarColunaCommandHandler(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ColunaDto> Handle(CriarColunaCommand request, CancellationToken cancellationToken)
    {
        var colunas = await _unitOfWork.Colunas.ObterPorProjetoAsync(request.ProjetoId);
        var proximaOrdem = colunas.Any() ? colunas.Max(c => c.Ordem) + 1 : 0;

        var coluna = new Coluna
        {
            Id = Guid.NewGuid(),
            Nome = request.Nome,
            ProjetoId = request.ProjetoId,
            Ordem = proximaOrdem,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        await _unitOfWork.Colunas.AdicionarAsync(coluna);
        await _unitOfWork.SalvarAlteracoesAsync();

        return _mapper.Map<ColunaDto>(coluna);
    }
}
