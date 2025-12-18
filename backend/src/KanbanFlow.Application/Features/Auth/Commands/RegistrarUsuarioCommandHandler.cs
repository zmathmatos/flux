namespace KanbanFlow.Application.Features.Auth.Commands;

using AutoMapper;
using MediatR;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Application.DTOs.Auth;
using KanbanFlow.Application.Interfaces;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Interfaces;

public class RegistrarUsuarioCommandHandler : IRequestHandler<RegistrarUsuarioCommand, AuthResponseDto>
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ITokenService _tokenService;
    private readonly IPasswordService _passwordService;
    private readonly IMapper _mapper;

    public RegistrarUsuarioCommandHandler(
        IUnitOfWork unitOfWork,
        ITokenService tokenService,
        IPasswordService passwordService,
        IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _tokenService = tokenService;
        _passwordService = passwordService;
        _mapper = mapper;
    }

    public async Task<AuthResponseDto> Handle(RegistrarUsuarioCommand request, CancellationToken cancellationToken)
    {
        var usuarioExistente = await _unitOfWork.Usuarios.ObterPorEmailAsync(request.Email);
        if (usuarioExistente != null)
            throw new InvalidOperationException("Email já cadastrado");

        var refreshToken = _tokenService.GerarRefreshToken();

        var usuario = new Usuario
        {
            Id = Guid.NewGuid(),
            Nome = request.Nome,
            Email = request.Email,
            SenhaHash = _passwordService.HashPassword(request.Senha),
            RefreshToken = refreshToken,
            RefreshTokenExpiraEm = DateTime.UtcNow.AddDays(7),
            CriadoEm = DateTime.UtcNow,
            AtualizadoEm = DateTime.UtcNow
        };

        await _unitOfWork.Usuarios.AdicionarAsync(usuario);
        
        try
        {
            await _unitOfWork.SalvarAlteracoesAsync();
        }
        catch (Exception ex) when (
            ex.InnerException != null &&
            ex.InnerException.GetType().FullName != null &&
            ex.InnerException.GetType().FullName.Contains("Npgsql"))
        {
            throw new InvalidOperationException(
                "Não foi possível conectar ao banco de dados. Verifique se o PostgreSQL está em execução.", ex);
        }

        var token = _tokenService.GerarToken(usuario.Id, usuario.Email);

        return new AuthResponseDto
        {
            Token = token,
            RefreshToken = refreshToken,
            Usuario = _mapper.Map<UsuarioDto>(usuario)
        };
    }
}
