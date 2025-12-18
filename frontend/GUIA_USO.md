# Guia de Uso - Notion Clone

## 🎯 Acesso Rápido

Abra seu navegador em: **http://localhost:3000**

A aplicação irá redirecionar automaticamente para o Dashboard.

## 📱 Navegação

### Menu Lateral (Sidebar)

O menu lateral está sempre visível e contém:

1. **Dashboard** - Visão geral e métricas
2. **Projetos** - Quadro Kanban com tarefas
3. **Reuniões** - Gestão de reuniões
4. **Relatórios** - Análises detalhadas
5. **Modo Claro/Escuro** - Alternar tema (no rodapé)

## 📊 Dashboard

### Principais Recursos:

- **Cards de Métricas**: Total de tarefas, concluídas, em andamento e tempo total
- **Gráfico de Produtividade**: Visualização semanal
- **Tarefas por Prioridade**: Distribuição visual
- **Próximas Reuniões**: Lista das 3 próximas
- **Atividade Recente**: Últimas tarefas criadas

## 📋 Projetos (Kanban)

### Gerenciar Colunas:

1. **Adicionar Coluna**: Clique em "Nova Coluna" no topo
2. **Excluir Coluna**: Clique nos 3 pontos (⋮) na coluna → "Excluir Coluna"

### Gerenciar Tarefas:

#### Criar Tarefa:

1. Clique em "Nova Tarefa" no final de uma coluna
2. Preencha:
   - Título (obrigatório)
   - Descrição
   - Prioridade (Baixa, Média, Alta, Urgente)
   - Estimativa em minutos
3. Clique em "Criar"

#### Editar Tarefa:

1. Clique em qualquer tarefa
2. No modal você pode:
   - Editar informações
   - Iniciar/pausar cronômetro
   - Ver tempo decorrido em tempo real
   - Excluir tarefa

### Cronômetro:

- **Iniciar**: Clique em "Iniciar" no modal da tarefa
- **Pausar**: Clique em "Pausar" (ícone fica verde quando ativo)
- **Tempo**: É salvo automaticamente ao pausar
- **Visualização**: Aparece no card da tarefa (ícone de relógio)

### Prioridades:

- **Baixa**: Verde
- **Média**: Amarelo
- **Alta**: Laranja
- **Urgente**: Vermelho

## 📅 Reuniões

### Criar Reunião:

1. Clique em "Nova Reunião"
2. Preencha:
   - Título (obrigatório)
   - Descrição
   - Data e Hora (obrigatório)
   - Duração em minutos
   - Local (sala física)
   - Link (para reuniões online)
3. Clique em "Criar Reunião"

### Visualizar Reuniões:

- **Próximas**: Reuniões futuras ordenadas por data
- **Passadas**: Histórico de reuniões
- **Cards**: Mostram todas as informações
- **Link**: Clique para entrar em reuniões online

### Excluir Reunião:

Clique no ícone de lixeira (🗑️) no card da reunião

## 📈 Relatórios

### Métricas Disponíveis:

1. **Total de Tarefas**: Quantidade total no projeto
2. **Tempo Total**: Soma de todo tempo trabalhado
3. **Taxa de Conclusão**: Percentual de tarefas concluídas
4. **Distribuição por Prioridade**: Gráfico de barras
5. **Tarefas por Coluna**: Distribuição entre colunas
6. **Resumo Executivo**: Insights e recomendações

### Exportar (em desenvolvimento):

Clique em "Exportar PDF" para baixar relatório completo

## 🎨 Modo Claro/Escuro

### Alternar Tema:

1. Vá até o final da sidebar (menu lateral)
2. Clique no botão com ícone de sol/lua
3. O tema muda instantaneamente
4. Preferência é salva automaticamente

### Cores:

- **Modo Claro**: Fundo branco, texto escuro
- **Modo Escuro**: Fundo escuro, texto claro
- **Transições**: Suaves entre temas

## 💡 Dicas de Uso

### Produtividade:

1. **Use Prioridades**: Organize tarefas por urgência
2. **Estimativas**: Defina estimativas realistas
3. **Cronômetro**: Registre tempo real de trabalho
4. **Colunas Personalizadas**: Crie fluxo adequado ao seu processo

### Organização:

1. **Dashboard Diário**: Comece o dia verificando o dashboard
2. **Reuniões**: Agende todas com antecedência
3. **Relatórios**: Revise semanalmente para insights
4. **Projetos Múltiplos**: Alterne entre projetos na aba superior

### Atalhos Visuais:

- **Verde**: Baixa prioridade, status OK
- **Amarelo**: Média prioridade, atenção
- **Laranja**: Alta prioridade, importante
- **Vermelho**: Urgente, ação imediata
- **Azul**: Informações gerais

## 🔄 Dados Mockados

A aplicação vem com dados de exemplo:

- **2 Projetos**:
  - "Desenvolvimento de App" (11 tarefas)
  - "Website Institucional" (3 tarefas)
- **Tarefas Variadas**:
  - Com e sem cronômetro ativo
  - Diferentes prioridades
  - Tempo já registrado
- **4 Reuniões**:
  - 3 agendadas para o futuro
  - 1 já concluída

## ⚠️ Observações Importantes

1. **Dados Temporários**: Os dados existem apenas durante a sessão do navegador
2. **Sem Backend**: Esta versão usa dados locais (Zustand)
3. **Sem Login**: Acesso direto sem autenticação
4. **Performance**: Otimizado para muitas tarefas
5. **Responsivo**: Funciona em desktop, tablet e mobile

## 🐛 Resolução de Problemas

### Página em Branco:

- Recarregue o navegador (F5)
- Limpe o cache (Ctrl + Shift + R)
- Verifique o console do desenvolvedor (F12)

### Tema não Muda:

- Limpe o localStorage
- Recarregue a página

### Dados Perdidos:

- Os dados são resetados ao recarregar
- Para persistir, implemente integração com backend

## 🚀 Performance

A aplicação é otimizada com:

- Renderização eficiente
- Lazy loading de componentes
- Memoização de cálculos
- Animações GPU-accelerated
- Bundle size otimizado

## 📱 Responsividade

Funciona perfeitamente em:

- **Desktop**: 1920x1080+
- **Laptop**: 1366x768+
- **Tablet**: 768px+
- **Mobile**: 375px+

---

**Divirta-se usando o Notion Clone!** 🎉

Para suporte ou dúvidas, consulte o README_APP.md
