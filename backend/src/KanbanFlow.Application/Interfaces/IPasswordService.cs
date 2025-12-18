namespace KanbanFlow.Application.Interfaces;

public interface IPasswordService
{
    string HashPassword(string senha);
    bool VerificarSenha(string senha, string hash);
}
