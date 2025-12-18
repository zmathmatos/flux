import { create } from "zustand";
import {
  Projeto,
  Coluna,
  Tarefa,
  Reuniao,
  DashboardMetrics,
  RelatorioTask,
} from "@/types";

interface KanbanState {
  projetoAtual: Projeto | null;
  setProjetoAtual: (projeto: Projeto | null) => void;
  atualizarProjeto: (projeto: Projeto) => void;

  adicionarColuna: (coluna: Coluna) => void;
  removerColuna: (colunaId: string) => void;
  atualizarColuna: (colunaId: string, nome: string) => void;

  adicionarTarefa: (tarefa: Tarefa) => void;
  moverTarefa: (
    tarefaId: string,
    novaColunaId: string,
    novaOrdem: number
  ) => void;
  atualizarTarefa: (tarefa: Tarefa) => void;
  removerTarefa: (tarefaId: string) => void;

  iniciarCronometro: (tarefaId: string) => void;
  pararCronometro: (tarefaId: string) => void;
  atualizarSegundosCronometro: (tarefaId: string, segundos: number) => void;

  reunioes: Reuniao[];
  adicionarReuniao: (reuniao: Reuniao) => void;
  removerReuniao: (reuniaoId: string) => void;
  atualizarReuniao: (reuniao: Reuniao) => void;

  calcularMetricas: () => DashboardMetrics;
  calcularRelatorio: () => RelatorioTask;
}

export const useKanbanStore = create<KanbanState>((set, get) => ({
  projetoAtual: null,
  reunioes: [],

  setProjetoAtual: (projeto) => set({ projetoAtual: projeto }),

  atualizarProjeto: (projeto) => set({ projetoAtual: projeto }),

  adicionarColuna: (coluna) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: [...state.projetoAtual.colunas, coluna],
        },
      };
    }),

  removerColuna: (colunaId) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.filter((c) => c.id !== colunaId),
        },
      };
    }),

  atualizarColuna: (colunaId, nome) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.map((c) =>
            c.id === colunaId ? { ...c, nome } : c
          ),
        },
      };
    }),

  adicionarTarefa: (tarefa) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.map((coluna) =>
            coluna.id === tarefa.colunaId
              ? { ...coluna, tarefas: [...coluna.tarefas, tarefa] }
              : coluna
          ),
        },
      };
    }),

  moverTarefa: (tarefaId, novaColunaId, novaOrdem) =>
    set((state) => {
      if (!state.projetoAtual) return state;

      let tarefaEncontrada: Tarefa | undefined;
      let colunaOrigemId: string | null = null;

      const colunas = state.projetoAtual.colunas.map((coluna) => {
        const tarefaIndex = coluna.tarefas.findIndex((t) => t.id === tarefaId);
        if (tarefaIndex !== -1) {
          tarefaEncontrada = { ...coluna.tarefas[tarefaIndex] };
          colunaOrigemId = coluna.id;
          return {
            ...coluna,
            tarefas: coluna.tarefas.filter((t) => t.id !== tarefaId),
          };
        }
        return coluna;
      });

      if (!tarefaEncontrada) return state;

      const tarefaMovida: Tarefa = {
        ...tarefaEncontrada,
        colunaId: novaColunaId,
        ordem: novaOrdem,
      };

      const colunasAtualizadas = colunas.map((coluna) => {
        if (coluna.id === novaColunaId) {
          const tarefas = [...coluna.tarefas];
          tarefas.splice(novaOrdem, 0, tarefaMovida);
          return {
            ...coluna,
            tarefas: tarefas.map((t, index) => ({ ...t, ordem: index })),
          };
        }
        return {
          ...coluna,
          tarefas: coluna.tarefas.map((t, index) => ({ ...t, ordem: index })),
        };
      });

      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: colunasAtualizadas,
        },
      };
    }),

  atualizarTarefa: (tarefa) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.map((coluna) => ({
            ...coluna,
            tarefas: coluna.tarefas.map((t) =>
              t.id === tarefa.id ? tarefa : t
            ),
          })),
        },
      };
    }),

  removerTarefa: (tarefaId) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.map((coluna) => ({
            ...coluna,
            tarefas: coluna.tarefas.filter((t) => t.id !== tarefaId),
          })),
        },
      };
    }),

  iniciarCronometro: (tarefaId) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.map((coluna) => ({
            ...coluna,
            tarefas: coluna.tarefas.map((t) =>
              t.id === tarefaId
                ? {
                    ...t,
                    cronometroAtivo: true,
                    cronometroIniciadoEm: new Date().toISOString(),
                  }
                : t
            ),
          })),
        },
      };
    }),

  pararCronometro: (tarefaId) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.map((coluna) => ({
            ...coluna,
            tarefas: coluna.tarefas.map((t) => {
              if (
                t.id === tarefaId &&
                t.cronometroAtivo &&
                t.cronometroIniciadoEm
              ) {
                const inicio = new Date(t.cronometroIniciadoEm).getTime();
                const agora = new Date().getTime();
                const segundosAdicionais = Math.floor((agora - inicio) / 1000);
                return {
                  ...t,
                  cronometroAtivo: false,
                  cronometroIniciadoEm: null,
                  segundosDecorridos:
                    (t.segundosDecorridos || 0) + segundosAdicionais,
                };
              }
              return t;
            }),
          })),
        },
      };
    }),

  atualizarSegundosCronometro: (tarefaId, segundos) =>
    set((state) => {
      if (!state.projetoAtual) return state;
      return {
        projetoAtual: {
          ...state.projetoAtual,
          colunas: state.projetoAtual.colunas.map((coluna) => ({
            ...coluna,
            tarefas: coluna.tarefas.map((t) =>
              t.id === tarefaId ? { ...t, segundosDecorridos: segundos } : t
            ),
          })),
        },
      };
    }),

  adicionarReuniao: (reuniao) =>
    set((state) => ({
      reunioes: [...state.reunioes, reuniao],
    })),

  removerReuniao: (reuniaoId) =>
    set((state) => ({
      reunioes: state.reunioes.filter((r) => r.id !== reuniaoId),
    })),

  atualizarReuniao: (reuniao) =>
    set((state) => ({
      reunioes: state.reunioes.map((r) => (r.id === reuniao.id ? reuniao : r)),
    })),

  calcularMetricas: () => {
    const state = get();
    const projeto = state.projetoAtual;

    if (!projeto) {
      return {
        totalTasks: 0,
        tasksConcluidas: 0,
        tasksEmAndamento: 0,
        tasksAtrasadas: 0,
        tempoTotalMinutos: 0,
        produtividadeSemanal: [],
        tarefasPorPrioridade: {},
        eficiencia: 0,
        velocidadeMedia: 0,
        proximosVencimentos: [],
      };
    }

    const allTarefas = projeto.colunas.flatMap((c) => c.tarefas);
    const colunasConcluidas = projeto.colunas.filter((c) =>
      /conclu/i.test(c.nome)
    );
    const colunasAndamento = projeto.colunas.filter((c) =>
      /andamento|progress/i.test(c.nome)
    );

    const tasksConcluidas = allTarefas.filter((t) =>
      colunasConcluidas.some((c) => c.id === t.colunaId)
    ).length;

    const tasksEmAndamento = allTarefas.filter((t) =>
      colunasAndamento.some((c) => c.id === t.colunaId)
    ).length;

    const tempoTotal = allTarefas.reduce(
      (acc, t) => acc + (t.segundosDecorridos || 0),
      0
    );

    const tarefasPorPrioridade = allTarefas.reduce((acc, t) => {
      const key = `${t.prioridade}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Exemplos de cálculo para as propriedades adicionais
    const eficiencia =
      allTarefas.length > 0 ? tasksConcluidas / allTarefas.length : 0;
    const velocidadeMedia =
      tasksConcluidas > 0 ? tempoTotal / tasksConcluidas : 0;
    const proximosVencimentos = allTarefas
      .filter((t) => t.dataVencimento)
      .sort(
        (a, b) =>
          new Date(a.dataVencimento!).getTime() -
          new Date(b.dataVencimento!).getTime()
      )
      .slice(0, 5);

    return {
      totalTasks: allTarefas.length,
      tasksConcluidas,
      tasksEmAndamento,
      tasksAtrasadas: 0,
      tempoTotalMinutos: Math.floor(tempoTotal / 60),
      produtividadeSemanal: [12, 19, 15, 22, 18, 25, 20],
      tarefasPorPrioridade,
      eficiencia,
      velocidadeMedia,
      proximosVencimentos,
    };
  },

  calcularRelatorio: () => {
    const state = get();
    const projeto = state.projetoAtual;

    if (!projeto) {
      return {
        total: 0,
        concluidas: 0,
        emAndamento: 0,
        atrasadas: 0,
        porPrioridade: {},
        tempoTotal: 0,
        mediaTempoTask: 0,
        tarefasPorColuna: {},
        produtividadeDiaria: [],
        tarefasPorTag: {},
      };
    }

    const allTarefas = projeto.colunas.flatMap((c) => c.tarefas);
    const colunasConcluidas = projeto.colunas.filter((c) =>
      /conclu/i.test(c.nome)
    );
    const colunasAndamento = projeto.colunas.filter((c) =>
      /andamento|progress/i.test(c.nome)
    );

    const concluidas = allTarefas.filter((t) =>
      colunasConcluidas.some((c) => c.id === t.colunaId)
    ).length;

    const emAndamento = allTarefas.filter((t) =>
      colunasAndamento.some((c) => c.id === t.colunaId)
    ).length;

    const tempoTotal = allTarefas.reduce(
      (acc, t) => acc + (t.segundosDecorridos || 0),
      0
    );

    const porPrioridade = allTarefas.reduce((acc, t) => {
      const key = `${t.prioridade}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const tarefasPorColuna = projeto.colunas.reduce((acc, c) => {
      acc[c.nome] = c.tarefas.length;
      return acc;
    }, {} as Record<string, number>);

    // Exemplo de produtividadeDiaria: quantidade de tarefas concluídas por dia
    const produtividadeDiaria = (() => {
      const map = new Map<string, number>();
      allTarefas.forEach((t) => {
        if (t.dataConclusao) {
          const dia = new Date(t.dataConclusao).toISOString().slice(0, 10);
          map.set(dia, (map.get(dia) || 0) + 1);
        }
      });
      return Array.from(map.entries()).map(([dia, qtd]) => ({
        data: dia,
        quantidade: qtd,
      }));
    })();

    // Exemplo de tarefasPorTag: quantidade de tarefas por tag
    const tarefasPorTag = (() => {
      const tagCount: Record<string, number> = {};
      allTarefas.forEach((t) => {
        if (Array.isArray(t.tags)) {
          (t.tags as unknown as string[]).forEach((tag: string) => {
            tagCount[tag] = (tagCount[tag] || 0) + 1;
          });
        }
      });
      return tagCount;
    })();

    return {
      total: allTarefas.length,
      concluidas,
      emAndamento,
      atrasadas: 0,
      porPrioridade,
      tempoTotal,
      mediaTempoTask:
        allTarefas.length > 0 ? tempoTotal / allTarefas.length : 0,
      tarefasPorColuna,
      produtividadeDiaria,
      tarefasPorTag,
    };
  },
}));
