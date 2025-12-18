namespace KanbanFlow.Domain.Entities;

using KanbanFlow.Domain.Common;

public class Projeto : BaseEntity
{
    public string Nome { get; set; } = string.Empty;
    public string? Descricao { get; set; }
    public Guid UsuarioId { get; set; }
    public Usuario Usuario { get; set; } = null!;
    public ICollection<Coluna> Colunas { get; set; } = new List<Coluna>();
}
