namespace KanbanFlow.Domain.Interfaces;

public interface IUnitOfWork : IDisposable
{
    IUsuarioRepository Usuarios { get; }
    IProjetoRepository Projetos { get; }
    IColunaRepository Colunas { get; }
    ITarefaRepository Tarefas { get; }
    Task<int> SalvarAlteracoesAsync();
}
