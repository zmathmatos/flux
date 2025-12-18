namespace KanbanFlow.Domain.Entities;

using KanbanFlow.Domain.Common;
using KanbanFlow.Domain.Enums;

public class Tarefa : BaseEntity
{
    public string Titulo { get; set; } = string.Empty;
    public string? Descricao { get; set; }
    public int Ordem { get; set; }
    public PrioridadeTarefa Prioridade { get; set; } = PrioridadeTarefa.Media;
    public Guid ColunaId { get; set; }
    public Coluna Coluna { get; set; } = null!;
    public ICollection<Comentario> Comentarios { get; set; } = new List<Comentario>();
}
