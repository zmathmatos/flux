# Configuração do Banco de Dados

## Problema: PostgreSQL não está rodando

O erro `Npgsql.NpgsqlException` ocorre porque o PostgreSQL não está ativo na porta 5432.

## Soluções

### Opção 1: Usar Docker (Recomendado)

Crie um arquivo `docker-compose.yml` na raiz do projeto:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: kanbanflow-postgres
    environment:
      POSTGRES_DB: kanbanflow
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
```

Execute:
```bash
docker-compose up -d
```

### Opção 2: Instalar PostgreSQL localmente

1. Baixe o PostgreSQL 16 de: https://www.postgresql.org/download/
2. Durante a instalação, defina a senha como `postgres`
3. Certifique-se de que o serviço está rodando:

**Windows:**
```powershell
Get-Service postgresql*
Start-Service postgresql-x64-16
```

**Linux/Mac:**
```bash
sudo systemctl start postgresql
# ou
brew services start postgresql@16
```

### Opção 3: Usar outro banco de dados (SQLite para desenvolvimento)

Se quiser evitar PostgreSQL para desenvolvimento local, você pode usar SQLite:

1. Instale o pacote NuGet no projeto Infrastructure:
```bash
dotnet add src/KanbanFlow.Infrastructure package Microsoft.EntityFrameworkCore.Sqlite
```

2. Atualize `appsettings.Development.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=kanbanflow.db"
  }
}
```

3. Atualize `Program.cs`:
```csharp
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    if (builder.Environment.IsDevelopment())
    {
        options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection"));
    }
    else
    {
        options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"));
    }
});
```

## Verificar se o PostgreSQL está rodando

```powershell
Test-NetConnection -ComputerName localhost -Port 5432
```

Se `TcpTestSucceeded: True`, o banco está acessível.

## Criar o banco de dados manualmente

Se preferir criar o banco sem migrations automáticas:

```powershell
# Conectar ao PostgreSQL
psql -U postgres -h localhost

# Criar banco de dados
CREATE DATABASE kanbanflow;

# Verificar
\l
```

## Executar migrations

```powershell
cd src/KanbanFlow.API
dotnet ef database update --project ../KanbanFlow.Infrastructure
```
