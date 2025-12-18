namespace KanbanFlow.Infrastructure.Repositories;

using KanbanFlow.Domain.Interfaces;
using KanbanFlow.Infrastructure.Data;

public class UnitOfWork : IUnitOfWork
{
    private readonly ApplicationDbContext _context;
    private IUsuarioRepository? _usuarioRepository;
    private IProjetoRepository? _projetoRepository;
    private IColunaRepository? _colunaRepository;
    private ITarefaRepository? _tarefaRepository;

    public UnitOfWork(ApplicationDbContext context)
    {
        _context = context;
    }

    public IUsuarioRepository Usuarios =>
        _usuarioRepository ??= new UsuarioRepository(_context);

    public IProjetoRepository Projetos =>
        _projetoRepository ??= new ProjetoRepository(_context);

    public IColunaRepository Colunas =>
        _colunaRepository ??= new ColunaRepository(_context);

    public ITarefaRepository Tarefas =>
        _tarefaRepository ??= new TarefaRepository(_context);

    public async Task<int> SalvarAlteracoesAsync()
    {
        return await _context.SaveChangesAsync();
    }

    public void Dispose()
    {
        _context.Dispose();
    }
}
