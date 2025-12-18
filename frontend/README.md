# Frontend - KanbanFlow

Frontend da aplicação KanbanFlow desenvolvido em Next.js 14 com TypeScript.

## Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── layout.tsx         # Layout raiz
│   ├── page.tsx           # Página inicial (redirect)
│   ├── login/             # Página de login
│   ├── registro/          # Página de registro
│   └── projetos/          # Páginas de projetos
├── components/            # Componentes React
│   ├── BoardKanban.tsx   # Board principal com DnD
│   ├── ColunaKanban.tsx  # Coluna do Kanban
│   ├── TarefaCard.tsx    # Card de tarefa
│   └── Modal*.tsx        # Modais diversos
├── services/             # Serviços de API
│   ├── authService.ts
│   ├── projetoService.ts
│   ├── tarefaService.ts
│   └── signalrService.ts
├── store/               # Zustand stores
│   └── kanbanStore.ts
├── types/               # TypeScript types
│   └── index.ts
└── lib/                # Utilitários
    ├── api.ts          # Configuração Axios
    └── utils.ts        # Funções auxiliares
```

## Tecnologias

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- @dnd-kit (Drag and Drop)
- React Query (TanStack Query)
- Zustand
- React Hook Form + Zod
- SignalR Client
- Axios
- Jest + Testing Library
- Playwright

## Como Rodar

1. Instale dependências: `npm install`
2. Configure `.env.local` (copie de `.env.local.example`)
3. Inicie dev server: `npm run dev`
4. Acesse: http://localhost:3000

## Scripts

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm start` - Servidor de produção
- `npm test` - Testes unitários
- `npm run test:e2e` - Testes E2E
- `npm run lint` - Linter
- `npm run type-check` - Verificação de tipos

## Testes

### Unitários

```bash
npm test
```

### E2E

```bash
npm run test:e2e
```

## Variáveis de Ambiente

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SIGNALR_URL=http://localhost:5000/hubs/kanban
```

## Funcionalidades

- ✅ Autenticação JWT
- ✅ Drag-and-drop de tarefas
- ✅ Sincronização em tempo real
- ✅ Validação de formulários
- ✅ Gerenciamento de estado otimista
- ✅ Interface responsiva
- ✅ Notificações toast
- ✅ Acessibilidade (WCAG AA)
