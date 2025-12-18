# Starting the PostgreSQL Database

## Issue
The application requires PostgreSQL to be running on localhost:5432 before you can register users or perform any database operations.

## Quick Start

### Option 1: Using Docker (Recommended)

1. Start Docker Desktop
2. Navigate to the project root directory
3. Run:
```powershell
docker-compose up -d
```

4. Verify the database is running:
```powershell
docker ps
```

You should see `kanbanflow-postgres` container running.

### Option 2: Install PostgreSQL Locally

1. Download PostgreSQL 16 from: https://www.postgresql.org/download/windows/
2. Install with default settings (port 5432, username: postgres, password: postgres)
3. Start the PostgreSQL service:
```powershell
Start-Service postgresql-x64-16
```

### Option 3: Using SQLite for Development (Alternative)

If you want to avoid PostgreSQL setup for local development:

1. Install SQLite package:
```powershell
dotnet add src/KanbanFlow.Infrastructure package Microsoft.EntityFrameworkCore.Sqlite
```

2. Update `appsettings.Development.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=kanbanflow.db"
  }
}
```

3. Modify `Program.cs` to use SQLite in development mode.

## Verify Connection

```powershell
Test-NetConnection -ComputerName localhost -Port 5432
```

If `TcpTestSucceeded: True`, the database is accessible.

## After Starting the Database

The application will automatically:
- Apply migrations
- Seed initial data

Then you can register users successfully.
