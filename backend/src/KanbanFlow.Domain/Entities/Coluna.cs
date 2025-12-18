namespace KanbanFlow.Domain.Entities;

using KanbanFlow.Domain.Common;

public class Coluna : BaseEntity
{
    public string Nome { get; set; } = string.Empty;
    public int Ordem { get; set; }
    public Guid ProjetoId { get; set; }
    public Projeto Projeto { get; set; } = null!;
    public ICollection<Tarefa> Tarefas { get; set; } = new List<Tarefa>();
}
