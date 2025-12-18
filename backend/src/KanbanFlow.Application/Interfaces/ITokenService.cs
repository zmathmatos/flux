namespace KanbanFlow.Application.Interfaces;

public interface ITokenService
{
    string GerarToken(Guid usuarioId, string email);
    string GerarRefreshToken();
    Guid? ValidarToken(string token);
}
