namespace KanbanFlow.Domain.Entities;

using KanbanFlow.Domain.Common;

public class Comentario : BaseEntity
{
    public string Texto { get; set; } = string.Empty;
    public Guid TarefaId { get; set; }
    public Tarefa Tarefa { get; set; } = null!;
    public Guid UsuarioId { get; set; }
    public Usuario Usuario { get; set; } = null!;
}
