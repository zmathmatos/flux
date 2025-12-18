# KanbanFlow

Sistema completo de gerenciamento de tarefas estilo Kanban com drag-and-drop, desenvolvido com Next.js (frontend) e .NET 8 (backend).

## 🚀 Tecnologias

### Backend

- **.NET 8** - Framework principal
- **ASP.NET Core** - API RESTful
- **Entity Framework Core** - ORM
- **PostgreSQL** - Banco de dados
- **MediatR** - CQRS pattern
- **AutoMapper** - Mapeamento de objetos
- **SignalR** - Comunicação em tempo real
- **JWT** - Autenticação e autorização
- **xUnit** - Testes unitários e de integração
- **FluentAssertions** - Assertions para testes
- **Serilog** - Logging estruturado

### Frontend

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **@dnd-kit** - Drag and drop acessível
- **React Query (TanStack Query)** - Gerenciamento de estado servidor
- **Zustand** - Gerenciamento de estado cliente
- **React Hook Form** - Formulários
- **Zod** - Validação de schemas
- **SignalR Client** - WebSocket
- **Axios** - Cliente HTTP
- **Jest** - Testes unitários
- **Playwright** - Testes E2E
- **Sonner** - Notificações toast

## 📋 Pré-requisitos

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 20+](https://nodejs.org/)
- [PostgreSQL 16+](https://www.postgresql.org/) (ou usar Docker)
- [Docker](https://www.docker.com/) (opcional, recomendado)

## 🏗️ Arquitetura

### Backend - Clean Architecture

```
backend/
├── src/
│   ├── KanbanFlow.Domain/          # Entidades, interfaces, enums
│   ├── KanbanFlow.Application/     # Casos de uso, DTOs, CQRS handlers
│   ├── KanbanFlow.Infrastructure/  # EF Core, repositórios, serviços
│   └── KanbanFlow.API/            # Controllers, middleware, SignalR hubs
└── tests/
    └── KanbanFlow.Tests/          # Testes unitários e de integração
```

**Padrões utilizados:**

- Clean Architecture / DDD
- CQRS com MediatR
- Repository Pattern
- Unit of Work
- Dependency Injection

### Frontend - Next.js App Router

```
frontend/
├── src/
│   ├── app/                  # Páginas e layouts (App Router)
│   ├── components/           # Componentes React reutilizáveis
│   ├── services/            # Serviços de API e SignalR
│   ├── store/               # Zustand stores
│   ├── types/               # TypeScript types e interfaces
│   └── lib/                 # Utilitários
└── tests/
    └── e2e/                 # Testes Playwright
```

## 🚀 Como Executar

### Opção 1: Com Docker (Recomendado)

1. **Clone o repositório:**

```bash
git clone <url-do-repositorio>
cd flash
```

2. **Configure as variáveis de ambiente:**

```bash
# Frontend
cp frontend/.env.local.example frontend/.env.local
```

3. **Inicie todos os serviços:**

```bash
docker-compose up --build
```

4. **Acesse a aplicação:**

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Swagger: http://localhost:5000/swagger

5. **Credenciais de demonstração:**

- Email: `demo@kanbanflow.com`
- Senha: `Demo@123`

### Opção 2: Desenvolvimento Local

#### Backend

1. **Configure o banco de dados:**

```bash
# Inicie apenas o PostgreSQL com Docker
docker-compose -f docker-compose.dev.yml up -d
```

2. **Configure as variáveis de ambiente:**
   Edite `backend/src/KanbanFlow.API/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=kanbanflow;Username=postgres;Password=postgres"
  },
  "Jwt": {
    "Key": "sua-chave-secreta-muito-longa-e-segura-aqui-minimo-32-caracteres",
    "Issuer": "KanbanFlow.API",
    "Audience": "KanbanFlow.Client"
  }
}
```

3. **Execute as migrations:**

```bash
cd backend/src/KanbanFlow.API
dotnet ef database update --project ../KanbanFlow.Infrastructure
```

4. **Execute o seed (dados de exemplo):**

```bash
cd backend
dotnet run --project src/KanbanFlow.Infrastructure
```

5. **Inicie o backend:**

```bash
cd backend/src/KanbanFlow.API
dotnet run
```

Backend estará rodando em: http://localhost:5000

#### Frontend

1. **Instale as dependências:**

```bash
cd frontend
npm install
```

2. **Configure as variáveis de ambiente:**

```bash
cp .env.local.example .env.local
```

Edite `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SIGNALR_URL=http://localhost:5000/hubs/kanban
```

3. **Inicie o frontend:**

```bash
npm run dev
```

Frontend estará rodando em: http://localhost:3000

## 🧪 Executar Testes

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

**Testes E2E:**

```bash
cd frontend
npx playwright install  # Primeira vez apenas
npm run test:e2e
```

## 📦 Build para Produção

### Backend

```bash
cd backend/src/KanbanFlow.API
dotnet publish -c Release -o ./publish
```

### Frontend

```bash
cd frontend
npm run build
npm start  # Para servir a build
```

## 🔐 Segurança

- **JWT** com refresh tokens
- **Senha** hash com PBKDF2 (100.000 iterações)
- **CORS** configurado para origens específicas
- **HTTPS** recomendado em produção
- **Variáveis de ambiente** para secrets
- **Validações** no cliente e servidor

## 🌐 API Endpoints

### Autenticação

- `POST /api/auth/registrar` - Criar nova conta
- `POST /api/auth/login` - Login

### Projetos

- `GET /api/projetos` - Listar projetos do usuário
- `GET /api/projetos/{id}` - Obter projeto específico
- `POST /api/projetos` - Criar projeto

### Colunas

- `POST /api/colunas` - Criar coluna

### Tarefas

- `POST /api/tarefas` - Criar tarefa
- `PUT /api/tarefas/mover` - Mover tarefa

### SignalR

- Hub: `/hubs/kanban`
- Eventos: `TarefaMovida`, `TarefaCriada`, `TarefaAtualizada`, `TarefaRemovida`, `ColunaCriada`

## 🎨 Funcionalidades

- ✅ Autenticação e registro de usuários
- ✅ Criação de projetos
- ✅ Criação de colunas personalizadas
- ✅ Criação de tarefas com prioridades
- ✅ Drag-and-drop fluido e acessível
- ✅ Sincronização em tempo real (SignalR)
- ✅ Interface responsiva (mobile-first)
- ✅ Validação de formulários
- ✅ Notificações toast
- ✅ Health checks
- ✅ Logging estruturado

## 📊 Melhorias Futuras

- [ ] Edição de tarefas
- [ ] Exclusão de tarefas e colunas
- [ ] Comentários em tarefas
- [ ] Anexos em tarefas
- [ ] Filtros e busca avançada
- [ ] Tags/labels personalizadas
- [ ] Atribuição de usuários às tarefas
- [ ] Histórico de atividades
- [ ] Notificações push
- [ ] Modo escuro
- [ ] Internacionalização (i18n) completa
- [ ] Exportação de dados

## 🐛 Solução de Problemas

### Backend não inicia

1. Verifique se o PostgreSQL está rodando:

```bash
docker ps | grep postgres
```

2. Verifique as migrations:

```bash
cd backend/src/KanbanFlow.API
dotnet ef migrations list --project ../KanbanFlow.Infrastructure
```

3. Reaplique as migrations:

```bash
dotnet ef database drop --project ../KanbanFlow.Infrastructure --force
dotnet ef database update --project ../KanbanFlow.Infrastructure
```

### Frontend não conecta ao backend

1. Verifique as variáveis de ambiente em `.env.local`
2. Verifique se o backend está rodando: http://localhost:5000/health
3. Verifique o CORS no backend (permitir http://localhost:3000)

### Testes E2E falhando

1. Certifique-se de que backend e banco estão rodando
2. Execute seed do banco antes dos testes
3. Instale os browsers do Playwright:

```bash
npx playwright install --with-deps
```

## 📝 Scripts Úteis

### Backend

```bash
# Criar migration
cd backend/src/KanbanFlow.API
dotnet ef migrations add NomeDaMigration --project ../KanbanFlow.Infrastructure

# Reverter migration
dotnet ef migrations remove --project ../KanbanFlow.Infrastructure

# Atualizar banco
dotnet ef database update --project ../KanbanFlow.Infrastructure

# Limpar e rebuildar
dotnet clean && dotnet build
```

### Frontend

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Análise de tipos
npm run type-check

# Lint
npm run lint

# Testes (watch mode)
npm run test:watch
```

## 👥 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 🙋‍♂️ Suporte

Para dúvidas e suporte, abra uma issue no repositório.

---

Desenvolvido com ❤️ usando Next.js e .NET
