# Notion Clone - Sistema de Gerenciamento de Tarefas

Sistema completo de gerenciamento de tarefas estilo Notion com funcionalidades avançadas.

## 🚀 Funcionalidades

### ✨ Principais Recursos

- **Sistema Kanban Completo**

  - Criar, editar e excluir tarefas
  - Colunas padrão: Em Aberto, Em Andamento, Concluído
  - Adicionar colunas personalizadas
  - Drag & drop entre colunas

- **Cronômetro Integrado**

  - Iniciar/pausar cronômetro para cada tarefa
  - Rastreamento automático de tempo
  - Histórico de tempo trabalhado

- **Estimativas de Tempo**

  - Definir estimativa em minutos para cada tarefa
  - Comparar tempo estimado vs tempo real
  - Melhorar planejamento futuro

- **Dashboard Completo**

  - Métricas em tempo real
  - Gráficos de produtividade semanal
  - Distribuição de tarefas por prioridade
  - Atividades recentes
  - Próximas reuniões

- **Sistema de Relatórios**

  - Análise detalhada de tarefas
  - Taxa de conclusão
  - Tempo total e médio por tarefa
  - Distribuição por coluna e prioridade
  - Recomendações inteligentes

- **Gestão de Reuniões**

  - Criar reuniões com data e hora
  - Adicionar local físico ou link online
  - Definir duração e participantes
  - Visualizar reuniões agendadas e passadas
  - Calendário integrado

- **Modo Claro/Escuro**

  - Alternância fácil entre temas
  - Preferência salva localmente
  - Design responsivo e acessível

- **Prioridades de Tarefas**
  - 4 níveis: Baixa, Média, Alta, Urgente
  - Visualização com cores distintas
  - Filtros e ordenação

## 🛠️ Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Zustand** - Gerenciamento de estado
- **Lucide React** - Ícones
- **React Query** - Gerenciamento de dados
- **Sonner** - Notificações

## 📦 Instalação

```bash
npm install
```

## 🚀 Executar

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Páginas Next.js
│   ├── dashboard/         # Dashboard principal
│   ├── projetos/          # Visualização de projetos
│   ├── reunioes/          # Gestão de reuniões
│   ├── relatorios/        # Relatórios e métricas
│   └── layout.tsx         # Layout principal
├── components/            # Componentes React
│   ├── Sidebar.tsx        # Menu lateral
│   ├── Modal.tsx          # Modal genérico
│   ├── BoardKanbanNew.tsx # Quadro Kanban
│   ├── ColunaKanbanNew.tsx # Coluna do Kanban
│   ├── TarefaCardNew.tsx  # Card de tarefa
│   └── ...                # Outros componentes
├── contexts/              # Contexts do React
│   └── ThemeContext.tsx   # Tema claro/escuro
├── store/                 # Store Zustand
│   └── kanbanStore.ts     # Estado global
├── types/                 # Tipos TypeScript
│   └── index.ts           # Interfaces e tipos
├── lib/                   # Utilitários
│   ├── mockData.ts        # Dados mockados
│   ├── taskUtils.ts       # Funções auxiliares
│   └── constants.ts       # Constantes
└── services/              # Serviços de API
```

## 🎨 Design

Interface inspirada no Notion com:

- Design minimalista e limpo
- Animações suaves
- Responsividade completa
- Acessibilidade (WCAG)
- Modo escuro elegante

## 📊 Dados Mockados

A aplicação inclui dados de exemplo:

- 2 projetos com múltiplas tarefas
- Tarefas em diferentes estados
- Reuniões agendadas
- Histórico de tempo
- Prioridades variadas

## 🔧 Configuração

### Tema

O tema (claro/escuro) é persistido no localStorage e pode ser alternado na sidebar.

### Dados

Os dados são gerenciados pelo Zustand e persistem durante a sessão.

## 🚀 Próximos Passos

- [ ] Integração com backend
- [ ] Autenticação de usuários
- [ ] Colaboração em tempo real
- [ ] Notificações push
- [ ] Exportação de relatórios em PDF
- [ ] Integração com calendários externos
- [ ] Anexos em tarefas
- [ ] Comentários em tarefas
- [ ] Tags e filtros avançados
- [ ] Busca global

## 📝 Licença

MIT

## 👨‍💻 Desenvolvimento

Desenvolvido com as melhores práticas:

- Código TypeScript tipado
- Componentes reutilizáveis
- Estado centralizado
- Performance otimizada
- SEO friendly
- Código limpo e sem comentários

---

**Nota**: Esta é uma aplicação completa e funcional com dados mockados. Para uso em produção, integre com um backend real.
