namespace KanbanFlow.Domain.Interfaces;

using KanbanFlow.Domain.Entities;

public interface IProjetoRepository : IRepository<Projeto>
{
    Task<IEnumerable<Projeto>> ObterPorUsuarioAsync(Guid usuarioId);
    Task<Projeto?> ObterComColunasAsync(Guid id);
}
