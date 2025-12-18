namespace KanbanFlow.Application.DTOs;

public class ProjetoDto
{
    public Guid Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string? Descricao { get; set; }
    public Guid UsuarioId { get; set; }
    public List<ColunaDto> Colunas { get; set; } = new();
}
