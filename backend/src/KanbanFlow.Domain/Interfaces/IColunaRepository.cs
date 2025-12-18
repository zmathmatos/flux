namespace KanbanFlow.Domain.Interfaces;

using KanbanFlow.Domain.Entities;

public interface IColunaRepository : IRepository<Coluna>
{
    Task<IEnumerable<Coluna>> ObterPorProjetoAsync(Guid projetoId);
    Task<Coluna?> ObterComTarefasAsync(Guid id);
}
