FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["src/KanbanFlow.API/KanbanFlow.API.csproj", "src/KanbanFlow.API/"]
COPY ["src/KanbanFlow.Application/KanbanFlow.Application.csproj", "src/KanbanFlow.Application/"]
COPY ["src/KanbanFlow.Domain/KanbanFlow.Domain.csproj", "src/KanbanFlow.Domain/"]
COPY ["src/KanbanFlow.Infrastructure/KanbanFlow.Infrastructure.csproj", "src/KanbanFlow.Infrastructure/"]

RUN dotnet restore "src/KanbanFlow.API/KanbanFlow.API.csproj"

COPY . .
WORKDIR "/src/src/KanbanFlow.API"
RUN dotnet build "KanbanFlow.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "KanbanFlow.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
EXPOSE 80
EXPOSE 443

COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "KanbanFlow.API.dll"]
