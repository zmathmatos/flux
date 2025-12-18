namespace KanbanFlow.Infrastructure.Repositories;

using Microsoft.EntityFrameworkCore;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Interfaces;
using KanbanFlow.Infrastructure.Data;

public class UsuarioRepository : Repository<Usuario>, IUsuarioRepository
{
    public UsuarioRepository(ApplicationDbContext context) : base(context) { }

    public async Task<Usuario?> ObterPorEmailAsync(string email)
    {
        return await _dbSet.FirstOrDefaultAsync(u => u.Email == email);
    }

    public async Task<Usuario?> ObterPorRefreshTokenAsync(string refreshToken)
    {
        return await _dbSet.FirstOrDefaultAsync(u => u.RefreshToken == refreshToken);
    }
}
