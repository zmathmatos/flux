namespace KanbanFlow.Tests.Infrastructure;

using Xunit;
using FluentAssertions;
using KanbanFlow.Infrastructure.Services;

public class PasswordServiceTests
{
    private readonly PasswordService _passwordService;

    public PasswordServiceTests()
    {
        _passwordService = new PasswordService();
    }

    [Fact]
    public void HashPassword_DeveGerarHashDiferente_ParaMesmaSenha()
    {
        var senha = "SenhaSegura@123";

        var hash1 = _passwordService.HashPassword(senha);
        var hash2 = _passwordService.HashPassword(senha);

        hash1.Should().NotBe(hash2);
    }

    [Fact]
    public void VerificarSenha_DeveRetornarTrue_ParaSenhaCorreta()
    {
        var senha = "SenhaSegura@123";
        var hash = _passwordService.HashPassword(senha);

        var resultado = _passwordService.VerificarSenha(senha, hash);

        resultado.Should().BeTrue();
    }

    [Fact]
    public void VerificarSenha_DeveRetornarFalse_ParaSenhaIncorreta()
    {
        var senhaCorreta = "SenhaSegura@123";
        var senhaIncorreta = "SenhaErrada@123";
        var hash = _passwordService.HashPassword(senhaCorreta);

        var resultado = _passwordService.VerificarSenha(senhaIncorreta, hash);

        resultado.Should().BeFalse();
    }
}
