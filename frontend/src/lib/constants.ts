export const APP_NAME = "Notion Clone";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION = "Sistema completo de gerenciamento de tarefas";

export const COLUNAS_PADRAO = [
  { nome: "Em Aberto", ordem: 0 },
  { nome: "Em Andamento", ordem: 1 },
  { nome: "Concluído", ordem: 2 },
];

export const PRIORIDADES = [
  { value: 0, label: "Baixa", color: "green" },
  { value: 1, label: "Média", color: "yellow" },
  { value: 2, label: "Alta", color: "orange" },
  { value: 3, label: "Urgente", color: "red" },
];

export const DURACAO_REUNIAO_PADRAO = [15, 30, 45, 60, 90, 120];

export const TEMA_STORAGE_KEY = "notion-clone-theme";
export const PROJETO_STORAGE_KEY = "notion-clone-projeto-atual";
