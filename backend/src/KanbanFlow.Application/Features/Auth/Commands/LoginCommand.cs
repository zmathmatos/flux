namespace KanbanFlow.Application.Features.Auth.Commands;

using MediatR;
using KanbanFlow.Application.DTOs.Auth;

public class LoginCommand : IRequest<AuthResponseDto>
{
    public string Email { get; set; } = string.Empty;
    public string Senha { get; set; } = string.Empty;
}
