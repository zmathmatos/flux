namespace KanbanFlow.Application.Features.Projetos.Commands;

using AutoMapper;
using MediatR;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Interfaces;

public class CriarProjetoCommandHandler : IRequestHandler<CriarProjetoCommand, ProjetoDto>
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public CriarProjetoCommandHandler(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<ProjetoDto> Handle(CriarProjetoCommand request, CancellationToken cancellationToken)
    {
        var projeto = new Projeto
        {
            Id = Guid.NewGuid(),
            Nome = request.Nome,
            Descricao = request.Descricao,
            UsuarioId = request.UsuarioId,
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        await _unitOfWork.Projetos.AdicionarAsync(projeto);
        await _unitOfWork.SalvarAlteracoesAsync();

        return _mapper.Map<ProjetoDto>(projeto);
    }
}
