#!/bin/bash

echo "Criando migration inicial..."
cd src/KanbanFlow.API
dotnet ef migrations add InitialCreate --project ../KanbanFlow.Infrastructure --startup-project . --context ApplicationDbContext

echo "Aplicando migrations..."
dotnet ef database update --project ../KanbanFlow.Infrastructure --startup-project . --context ApplicationDbContext

echo "Migration concluída!"
