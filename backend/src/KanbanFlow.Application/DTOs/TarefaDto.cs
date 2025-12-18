namespace KanbanFlow.Application.DTOs;

public class TarefaDto
{
    public Guid Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public string? Descricao { get; set; }
    public int Ordem { get; set; }
    public int Prioridade { get; set; }
    public Guid ColunaId { get; set; }
    public List<ComentarioDto> Comentarios { get; set; } = new();
}
