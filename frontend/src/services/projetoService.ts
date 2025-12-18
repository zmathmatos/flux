import { Projeto, CriarProjetoDto, Coluna, Tarefa } from "@/types";

const PROJETOS_KEY = "mock_projetos";

function readProjetos(): Projeto[] {
  const raw = localStorage.getItem(PROJETOS_KEY);
  if (!raw) {
    const demo: Projeto[] = [
      {
        id: "proj-1",
        nome: "Projeto Demo",
        descricao: "Projeto de demonstração com dados mockados",
        usuarioId: "user-1",
        // provide default status & ordem so demo works with the projects board
        status: "aberto",
        ordem: 0,
        colunas: [
          {
            id: "col-a",
            nome: "Aberto",
            ordem: 0,
            projetoId: "proj-1",
            tarefas: [
              {
                id: "t-1",
                titulo: "Exemplo: Criar layout",
                descricao: "Criar o layout inicial do kanban",
                ordem: 0,
                prioridade: 1,
                colunaId: "col-a",
                comentarios: [],
                estimativaMin: 90,
                cronometroAtivo: false,
                cronometroIniciadoEm: null,
                segundosDecorridos: 0,
              } as Tarefa,
              {
                id: "t-2",
                titulo: "Escrever documentação",
                descricao: "Documentar o fluxo de trabalho",
                ordem: 1,
                prioridade: 0,
                colunaId: "col-a",
                comentarios: [],
                estimativaMin: 30,
                cronometroAtivo: false,
                cronometroIniciadoEm: null,
                segundosDecorridos: 0,
              } as Tarefa,
            ],
          } as Coluna,
          {
            id: "col-b",
            nome: "Em Andamento",
            ordem: 1,
            projetoId: "proj-1",
            tarefas: [
              {
                id: "t-3",
                titulo: "Implementar autenticação",
                descricao: "Login com mock e persistência local",
                ordem: 0,
                prioridade: 2,
                colunaId: "col-b",
                comentarios: [],
                estimativaMin: 120,
                cronometroAtivo: false,
                cronometroIniciadoEm: null,
                segundosDecorridos: 0,
              } as Tarefa,
            ],
          } as Coluna,
          {
            id: "col-c",
            nome: "Concluído",
            ordem: 2,
            projetoId: "proj-1",
            tarefas: [],
          } as Coluna,
        ],
      },
    ];
    localStorage.setItem(PROJETOS_KEY, JSON.stringify(demo));
    return demo;
  }
  return JSON.parse(raw);
}

export function writeProjetos(projetos: Projeto[]) {
  localStorage.setItem(PROJETOS_KEY, JSON.stringify(projetos));
}

function genId(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export const projetoService = {
  async listar(): Promise<Projeto[]> {
    return readProjetos();
  },

  async obterPorId(id: string): Promise<Projeto> {
    const projetos = readProjetos();
    const p = projetos.find((x) => x.id === id);
    if (!p) throw new Error("Projeto não encontrado");
    return p;
  },

  async criar(dados: CriarProjetoDto): Promise<Projeto> {
    const projetos = readProjetos();
    const novo: Projeto = {
      id: genId("proj"),
      nome: dados.nome,
      descricao: dados.descricao,
      usuarioId: "user-1",
      colunas: [],
      status: "aberto",
      ordem: projetos.filter((p) => p.status === "aberto").length,
    };
    projetos.push(novo);
    writeProjetos(projetos);
    return novo;
  },

  async atualizarStatus(
    projetoId: string,
    status: "aberto" | "andamento" | "concluido",
    ordem: number
  ): Promise<Projeto> {
    const projetos = readProjetos();
    const idx = projetos.findIndex((p) => p.id === projetoId);
    if (idx === -1) throw new Error("Projeto não encontrado");

    // Set new status and ordem for the project
    projetos[idx].status = status;
    projetos[idx].ordem = ordem;

    // Recompute ordens for all projects in each status to be 0..n-1
    const statuses: ("aberto" | "andamento" | "concluido")[] = [
      "aberto",
      "andamento",
      "concluido",
    ];

    for (const s of statuses) {
      const group = projetos
        .filter((p) => p.status === s)
        .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
      group.forEach((p, i) => (p.ordem = i));
    }

    writeProjetos(projetos);
    return projetos[idx];
  },

  async atualizar(
    projetoId: string,
    dados: { nome?: string; descricao?: string }
  ): Promise<Projeto> {
    const projetos = readProjetos();
    const idx = projetos.findIndex((p) => p.id === projetoId);
    if (idx === -1) throw new Error("Projeto não encontrado");

    if (dados.nome !== undefined) projetos[idx].nome = dados.nome;
    if (dados.descricao !== undefined) projetos[idx].descricao = dados.descricao;

    writeProjetos(projetos);
    return projetos[idx];
  },

  async remover(projetoId: string): Promise<void> {
    const projetos = readProjetos();
    const filtered = projetos.filter((p) => p.id !== projetoId);
    writeProjetos(filtered);
  },
};
