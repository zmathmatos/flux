namespace KanbanFlow.Infrastructure.Data;

using KanbanFlow.Application.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

public static class DataSeeder
{
    public static async Task InitializeAsync(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var services = scope.ServiceProvider;
        var logger = services.GetRequiredService<ILogger<ApplicationDbContext>>();

        try
        {
            var context = services.GetRequiredService<ApplicationDbContext>();
            var passwordService = services.GetRequiredService<IPasswordService>();

            logger.LogInformation("Verificando conexão com o banco de dados...");
            
            var canConnect = await context.Database.CanConnectAsync();
            if (!canConnect)
            {
                logger.LogWarning("Não foi possível conectar ao banco de dados. Verifique se o PostgreSQL está rodando.");
                return;
            }

            logger.LogInformation("Aplicando migrations...");
            await context.Database.MigrateAsync();
            
            logger.LogInformation("Executando seed de dados...");
            await DbInitializer.SeedAsync(context, passwordService);
            
            logger.LogInformation("Seed concluído com sucesso!");
        }
        catch (Npgsql.NpgsqlException ex)
        {
            logger.LogError(ex, "Erro de conexão com PostgreSQL: {Message}. Verifique se o servidor está rodando e as credenciais estão corretas.", ex.Message);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Erro ao executar seed do banco de dados: {Message}", ex.Message);
        }
    }
}
