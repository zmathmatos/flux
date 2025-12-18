namespace KanbanFlow.Domain.Interfaces;

using KanbanFlow.Domain.Entities;

public interface IUsuarioRepository : IRepository<Usuario>
{
    Task<Usuario?> ObterPorEmailAsync(string email);
    Task<Usuario?> ObterPorRefreshTokenAsync(string refreshToken);
}
