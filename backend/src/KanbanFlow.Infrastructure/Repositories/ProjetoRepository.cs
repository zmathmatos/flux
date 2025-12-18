namespace KanbanFlow.Infrastructure.Repositories;

using Microsoft.EntityFrameworkCore;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Interfaces;
using KanbanFlow.Infrastructure.Data;

public class ProjetoRepository : Repository<Projeto>, IProjetoRepository
{
    public ProjetoRepository(ApplicationDbContext context) : base(context) { }

    public async Task<IEnumerable<Projeto>> ObterPorUsuarioAsync(Guid usuarioId)
    {
        return await _dbSet
            .Where(p => p.UsuarioId == usuarioId)
            .OrderByDescending(p => p.CriadoEm)
            .ToListAsync();
    }

    public async Task<Projeto?> ObterComColunasAsync(Guid id)
    {
        return await _dbSet
            .Include(p => p.Colunas.OrderBy(c => c.Ordem))
            .ThenInclude(c => c.Tarefas.OrderBy(t => t.Ordem))
            .FirstOrDefaultAsync(p => p.Id == id);
    }
}
