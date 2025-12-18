namespace KanbanFlow.Infrastructure.Repositories;

using Microsoft.EntityFrameworkCore;
using KanbanFlow.Domain.Entities;
using KanbanFlow.Domain.Interfaces;
using KanbanFlow.Infrastructure.Data;

public class TarefaRepository : Repository<Tarefa>, ITarefaRepository
{
    public TarefaRepository(ApplicationDbContext context) : base(context) { }

    public async Task<IEnumerable<Tarefa>> ObterPorColunaAsync(Guid colunaId)
    {
        return await _dbSet
            .Where(t => t.ColunaId == colunaId)
            .OrderBy(t => t.Ordem)
            .ToListAsync();
    }

    public async Task<Tarefa?> ObterComComentariosAsync(Guid id)
    {
        return await _dbSet
            .Include(t => t.Comentarios)
            .ThenInclude(c => c.Usuario)
            .FirstOrDefaultAsync(t => t.Id == id);
    }

    public async Task<IEnumerable<Tarefa>> PesquisarAsync(Guid projetoId, string? texto)
    {
        var query = _dbSet
            .Include(t => t.Coluna)
            .Where(t => t.Coluna.ProjetoId == projetoId);

        if (!string.IsNullOrWhiteSpace(texto))
        {
            query = query.Where(t =>
                t.Titulo.Contains(texto) ||
                (t.Descricao != null && t.Descricao.Contains(texto)));
        }

        return await query.ToListAsync();
    }
}
