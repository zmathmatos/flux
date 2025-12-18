namespace KanbanFlow.Application.Features.Auth.Commands;

using MediatR;
using KanbanFlow.Application.DTOs.Auth;

public class RegistrarUsuarioCommand : IRequest<AuthResponseDto>
{
    public string Nome { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Senha { get; set; } = string.Empty;
}
