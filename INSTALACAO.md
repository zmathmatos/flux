# Guia de Instalação e Execução - KanbanFlow

## Status Atual

✅ **Backend**: Código corrigido e sem erros de compilação  
⚠️ **Frontend**: Requer instalação de dependências

## Pré-requisitos

- .NET 8 SDK
- Node.js 18+ e npm
- PostgreSQL 16 (ou Docker para usar docker-compose)
- Docker e Docker Compose (opcional, mas recomendado)

## Instalação

### Opção 1: Usando Docker Compose (Recomendado)

1. **Instalar dependências do frontend:**

```bash
cd frontend
npm install
```

2. **Iniciar toda a aplicação:**

```bash
cd ..
docker-compose up --build
```

Isso iniciará:

- PostgreSQL na porta 5432
- Backend API na porta 5000
- Frontend na porta 3000

### Opção 2: Execução Manual

#### Backend

1. **Restaurar pacotes NuGet:**

```bash
cd backend
dotnet restore
```

2. **Configurar string de conexão:**

   Edite `backend/src/KanbanFlow.API/appsettings.json` e ajuste a ConnectionString do PostgreSQL:

   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Host=localhost;Port=5432;Database=kanbanflow;Username=postgres;Password=sua_senha"
   }
   ```

3. **Aplicar migrations:**

```bash
cd src/KanbanFlow.API
dotnet ef database update
```

4. **Executar o backend:**

```bash
dotnet run
```

O backend estará disponível em `http://localhost:5000`

#### Frontend

1. **Instalar dependências:**

```bash
cd frontend
npm install
```

2. **Configurar variáveis de ambiente:**

   Crie o arquivo `frontend/.env.local`:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   NEXT_PUBLIC_SIGNALR_URL=http://localhost:5000/hubs/kanban
   ```

3. **Executar o frontend:**

```bash
npm run dev
```

O frontend estará disponível em `http://localhost:3000`

## Testes

### Backend

```bash
cd backend
dotnet test
```

### Frontend

**Testes unitários:**

```bash
cd frontend
npm test
```

**Testes E2E com Playwright:**

```bash
npm run test:e2e
```

## Verificação de Erros Corrigidos

### Backend ✅

- ✅ Removidas dependências desnecessárias do Serilog
- ✅ Corrigidos using statements nos testes
- ✅ Simplificada configuração de health checks
- ✅ Todos os testes compilando corretamente

### Frontend ⚠️

Os "erros" reportados no frontend são apenas avisos de módulos não instalados. Após executar `npm install`, todos serão resolvidos:

- `axios` - Cliente HTTP
- `@microsoft/signalr` - WebSocket real-time
- `zustand` - Gerenciamento de estado
- `clsx` e `tailwind-merge` - Utilitários CSS
- `@dnd-kit/*` - Biblioteca drag-and-drop
- `lucide-react` - Ícones
- E todas as outras dependências listadas no `package.json`

**Nota sobre avisos do Tailwind CSS**: Os avisos `Unknown at rule @tailwind` e `@apply` no arquivo `globals.css` são falsos positivos do linter CSS. Eles são diretivas válidas do Tailwind e funcionarão corretamente após a instalação.

## Estrutura da Aplicação

```
flash/
├── backend/                    # API .NET 8
│   ├── src/
│   │   ├── KanbanFlow.Domain/         # Entidades e interfaces
│   │   ├── KanbanFlow.Application/     # CQRS + MediatR
│   │   ├── KanbanFlow.Infrastructure/  # EF Core + Repositórios
│   │   └── KanbanFlow.API/            # Controllers + SignalR
│   └── tests/
│       └── KanbanFlow.Tests/          # Testes unitários
│
├── frontend/                   # Next.js 14
│   ├── src/
│   │   ├── app/               # Pages (App Router)
│   │   ├── components/        # Componentes React
│   │   ├── services/          # API e SignalR
│   │   ├── store/             # Zustand state
│   │   └── lib/               # Utilitários
│   └── tests/
│       └── e2e/               # Testes Playwright
│
├── docker-compose.yml          # Orquestração de containers
└── .github/workflows/          # CI/CD pipelines
```

## Funcionalidades

- 🔐 Autenticação JWT com refresh tokens
- 📋 Gerenciamento de projetos e colunas
- 🎯 Sistema drag-and-drop de tarefas
- ⚡ Atualizações em tempo real via SignalR
- 🎨 Interface moderna com Tailwind CSS
- 🧪 Testes unitários e E2E
- 🐳 Containerização com Docker
- 🚀 CI/CD com GitHub Actions

## Usuário Padrão (Seed Data)

Após aplicar as migrations, um usuário de teste será criado:

- **Email**: `admin@kanbanflow.com`
- **Senha**: `Admin@123`

## Problemas Comuns

### Backend não compila

- Verifique se o .NET 8 SDK está instalado: `dotnet --version`
- Execute `dotnet restore` na pasta backend
- Verifique se o PostgreSQL está rodando

### Frontend com erros de módulo

- Execute `npm install` na pasta frontend
- Limpe o cache: `npm cache clean --force`
- Delete `node_modules` e `package-lock.json`, então execute `npm install` novamente

### Erro de conexão com banco de dados

- Verifique se o PostgreSQL está rodando
- Confirme a string de conexão no `appsettings.json`
- Execute as migrations: `dotnet ef database update`

### SignalR não conecta

- Verifique se o backend está rodando
- Confirme a URL no `.env.local` do frontend
- Verifique se CORS está configurado corretamente no backend

## Suporte

Para mais informações, consulte:

- [README Backend](backend/README.md)
- [README Frontend](frontend/README.md)
