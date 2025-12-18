namespace KanbanFlow.Application.Features.Auth.Commands;

using AutoMapper;
using MediatR;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Application.DTOs.Auth;
using KanbanFlow.Application.Interfaces;
using KanbanFlow.Domain.Interfaces;

public class LoginCommandHandler : IRequestHandler<LoginCommand, AuthResponseDto>
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ITokenService _tokenService;
    private readonly IPasswordService _passwordService;
    private readonly IMapper _mapper;

    public LoginCommandHandler(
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

    public async Task<AuthResponseDto> Handle(LoginCommand request, CancellationToken cancellationToken)
    {
        var usuario = await _unitOfWork.Usuarios.ObterPorEmailAsync(request.Email);
        if (usuario == null || !_passwordService.VerificarSenha(request.Senha, usuario.SenhaHash))
            throw new UnauthorizedAccessException("Email ou senha inválidos");

        var refreshToken = _tokenService.GerarRefreshToken();
        usuario.RefreshToken = refreshToken;
        usuario.RefreshTokenExpiraEm = DateTime.UtcNow.AddDays(7);
        usuario.AtualizadoEm = DateTime.UtcNow;

        await _unitOfWork.Usuarios.AtualizarAsync(usuario);
        await _unitOfWork.SalvarAlteracoesAsync();

        var token = _tokenService.GerarToken(usuario.Id, usuario.Email);

        return new AuthResponseDto
        {
            Token = token,
            RefreshToken = refreshToken,
            Usuario = _mapper.Map<UsuarioDto>(usuario)
        };
    }
}
