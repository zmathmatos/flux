import { Reuniao } from "@/types";

const REUNIOES_KEY = "mock_reunioes";

function readReunioes(): Reuniao[] {
  const raw = localStorage.getItem(REUNIOES_KEY);
  if (!raw) {
    const demo: Reuniao[] = [
      {
        id: `r-${Date.now()}`,
        titulo: "Daily Standup",
        descricao: "Reunião diária do time",
        dataInicio: new Date().toISOString(),
        duracaoMin: 15,
        participantes: ["user-1"],
      },
    ];
    localStorage.setItem(REUNIOES_KEY, JSON.stringify(demo));
    return demo;
  }
  return JSON.parse(raw);
}

function writeReunioes(reunioes: Reuniao[]) {
  localStorage.setItem(REUNIOES_KEY, JSON.stringify(reunioes));
}

function genId(prefix = "r") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export const reuniaoService = {
  async listar(): Promise<Reuniao[]> {
    return readReunioes();
  },

  async criar(dados: Omit<Reuniao, "id">): Promise<Reuniao> {
    const reunioes = readReunioes();
    const nova: Reuniao = { id: genId(), ...dados } as Reuniao;
    reunioes.push(nova);
    writeReunioes(reunioes);
    return nova;
  },

  async remover(id: string): Promise<void> {
    const reunioes = readReunioes();
    const idx = reunioes.findIndex((r) => r.id === id);
    if (idx !== -1) {
      reunioes.splice(idx, 1);
      writeReunioes(reunioes);
    }
  },
};
