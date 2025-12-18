namespace KanbanFlow.Domain.Interfaces;

using KanbanFlow.Domain.Entities;

public interface ITarefaRepository : IRepository<Tarefa>
{
    Task<IEnumerable<Tarefa>> ObterPorColunaAsync(Guid colunaId);
    Task<Tarefa?> ObterComComentariosAsync(Guid id);
    Task<IEnumerable<Tarefa>> PesquisarAsync(Guid projetoId, string? texto);
}
