namespace KanbanFlow.Infrastructure.Repositories;

using Microsoft.EntityFrameworkCore;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Interfaces;
using KanbanFlow.Infrastructure.Data;

public class ColunaRepository : Repository<Coluna>, IColunaRepository
{
    public ColunaRepository(ApplicationDbContext context) : base(context) { }

    public async Task<IEnumerable<Coluna>> ObterPorProjetoAsync(Guid projetoId)
    {
        return await _dbSet
            .Where(c => c.ProjetoId == projetoId)
            .OrderBy(c => c.Ordem)
            .ToListAsync();
    }

    public async Task<Coluna?> ObterComTarefasAsync(Guid id)
    {
        return await _dbSet
            .Include(c => c.Tarefas.OrderBy(t => t.Ordem))
            .FirstOrDefaultAsync(c => c.Id == id);
    }
}
