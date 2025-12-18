@echo off
echo Executando seed do banco de dados...
cd src\KanbanFlow.Infrastructure\Data
dotnet run --project ../../KanbanFlow.Infrastructure SeedData.cs
echo Seed concluído!
pause
