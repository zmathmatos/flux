# Backend - KanbanFlow API

Backend da aplicação KanbanFlow desenvolvido em .NET 8 com Clean Architecture.

## Estrutura do Projeto

### KanbanFlow.Domain

Camada de domínio contendo:

- **Entities**: Entidades do domínio (Usuario, Projeto, Coluna, Tarefa, Comentario)
- **Interfaces**: Contratos de repositórios
- **Enums**: Enumerações (PrioridadeTarefa)

### KanbanFlow.Application

Camada de aplicação com lógica de negócio:

- **Features**: Organizados por recurso (Auth, Projetos, Colunas, Tarefas)
- **Commands**: Operações de escrita (CQRS)
- **Queries**: Operações de leitura (CQRS)
- **DTOs**: Data Transfer Objects
- **Mappings**: Perfis do AutoMapper

### KanbanFlow.Infrastructure

Camada de infraestrutura:

- **Data**: DbContext e configurações do EF Core
- **Repositories**: Implementações dos repositórios
- **Services**: Serviços de infraestrutura (Token, Password)

### KanbanFlow.API

Camada de apresentação:

- **Controllers**: Endpoints REST
- **Hubs**: SignalR hubs para tempo real
- **Middleware**: Tratamento de erros
- **Configuration**: Startup e DI

## Tecnologias

- .NET 8
- Entity Framework Core 8
- PostgreSQL
- MediatR (CQRS)
- AutoMapper
- FluentValidation
- SignalR
- JWT Bearer Authentication
- Serilog
- xUnit + Moq + FluentAssertions

## Como Rodar

1. Configure a connection string em `appsettings.json`
2. Execute as migrations: `dotnet ef database update`
3. Execute o seed: `dotnet run --project src/KanbanFlow.Infrastructure`
4. Inicie a API: `dotnet run --project src/KanbanFlow.API`

## Testes

```bash
dotnet test
```

## Migrations

```bash
# Criar migration
dotnet ef migrations add NomeDaMigration --project src/KanbanFlow.Infrastructure --startup-project src/KanbanFlow.API

# Aplicar migrations
dotnet ef database update --project src/KanbanFlow.Infrastructure --startup-project src/KanbanFlow.API
```
