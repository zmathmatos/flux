export interface Usuario {
  id: string;
  nome: string;
  email: string;
  avatar?: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  usuario: Usuario;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegistroRequest {
  nome: string;
  email: string;
  senha: string;
}

export enum PrioridadeTarefa {
  Baixa = 0,
  Media = 1,
  Alta = 2,
  Urgente = 3,
}

export interface Comentario {
  id: string;
  texto: string;
  tarefaId: string;
  usuarioId: string;
  nomeUsuario: string;
  criadoEm: string;
}

export interface Tarefa {
  id: string;
  titulo: string;
  descricao?: string;
  ordem: number;
  prioridade: PrioridadeTarefa;
  colunaId: string;
  comentarios: Comentario[];
  estimativaMin?: number;
  cronometroAtivo?: boolean;
  cronometroIniciadoEm?: string | null;
  segundosDecorridos?: number;
  dataCriacao: string;
  dataVencimento?: string;
  tags?: string[];
  responsavel?: string;
  dataConclusao?: string;
}

export interface Coluna {
  id: string;
  nome: string;
  ordem: number;
  projetoId: string;
  tarefas: Tarefa[];
  cor?: string;
  limite?: number;
}

export interface Projeto {
  id: string;
  nome: string;
  descricao?: string;
  usuarioId: string;
  colunas: Coluna[];
  status?: "aberto" | "andamento" | "concluido";
  ordem?: number;
  dataCriacao: string;
  dataAtualizacao: string;
  icone?: string;
  cor?: string;
}

export interface CriarProjetoDto {
  nome: string;
  descricao?: string;
}

export interface CriarColunaDto {
  nome: string;
  projetoId: string;
}

export interface CriarTarefaDto {
  titulo: string;
  descricao?: string;
  prioridade: PrioridadeTarefa;
  colunaId: string;
}

export interface MoverTarefaDto {
  tarefaId: string;
  novaColunaId: string;
  novaOrdem: number;
}

export interface Reuniao {
  id: string;
  titulo: string;
  descricao?: string;
  dataInicio: string;
  duracaoMin: number;
  participantes?: string[];
  local?: string;
  link?: string;
  status?: "agendada" | "em-andamento" | "concluida" | "cancelada";
  criadoPor?: string;
  cor?: string;
  recorrencia?: "nenhuma" | "diaria" | "semanal" | "mensal";
  lembrete?: number;
}

export interface RelatorioTask {
  total: number;
  concluidas: number;
  emAndamento: number;
  atrasadas: number;
  porPrioridade: Record<string, number>;
  tempoTotal: number;
  mediaTempoTask: number;
  tarefasPorColuna: Record<string, number>;
  produtividadeDiaria: { data: string; quantidade: number }[];
  tarefasPorTag: Record<string, number>;
}

export interface DashboardMetrics {
  totalTasks: number;
  tasksConcluidas: number;
  tasksEmAndamento: number;
  tasksAtrasadas: number;
  tempoTotalMinutos: number;
  produtividadeSemanal: number[];
  tarefasPorPrioridade: Record<string, number>;
  eficiencia: number;
  velocidadeMedia: number;
  proximosVencimentos: Tarefa[];
}

export interface CronometroTask {
  tarefaId: string;
  iniciado: boolean;
  iniciadoEm: string | null;
  segundosDecorridos: number;
}

export interface EventoCalendario {
  id: string;
  titulo: string;
  data: string;
  tipo: "reuniao" | "tarefa" | "evento";
  cor?: string;
}
