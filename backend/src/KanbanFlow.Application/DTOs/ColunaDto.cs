namespace KanbanFlow.Application.DTOs;

public class ColunaDto
{
    public Guid Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public int Ordem { get; set; }
    public Guid ProjetoId { get; set; }
    public List<TarefaDto> Tarefas { get; set; } = new();
}
