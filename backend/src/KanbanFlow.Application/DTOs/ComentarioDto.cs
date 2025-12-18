namespace KanbanFlow.Application.DTOs;

public class ComentarioDto
{
    public Guid Id { get; set; }
    public string Texto { get; set; } = string.Empty;
    public Guid TarefaId { get; set; }
    public Guid UsuarioId { get; set; }
    public string NomeUsuario { get; set; } = string.Empty;
    public DateTime CriadoEm { get; set; }
}
