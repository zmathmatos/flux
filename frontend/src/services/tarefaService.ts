import { Tarefa, CriarTarefaDto, MoverTarefaDto } from "@/types";
import { projetoService, writeProjetos } from "./projetoService";

function genId(prefix = "t") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export const tarefaService = {
  async criar(dados: CriarTarefaDto): Promise<Tarefa> {
    const projetos = await projetoService.listar();

    let projetoIdx = -1;
    let colunaFound: any = null;

    for (let i = 0; i < projetos.length; i++) {
      const p = projetos[i];
      const c = p.colunas.find((col) => col.id === dados.colunaId);
      if (c) {
        colunaFound = c;
        projetoIdx = i;
        break;
      }
    }

    if (!colunaFound) throw new Error("Coluna não encontrada");

    const nova: Tarefa = {
      id: genId(),
      titulo: dados.titulo,
      descricao: dados.descricao,
      ordem: colunaFound.tarefas.length,
      prioridade: dados.prioridade,
      colunaId: dados.colunaId,
      comentarios: [],
      estimativaMin: (dados as any).estimativaMin ?? undefined,
      cronometroAtivo: false,
      cronometroIniciadoEm: null,
      segundosDecorridos: 0,
    } as Tarefa;

    projetos[projetoIdx].colunas = projetos[projetoIdx].colunas.map((c) =>
      c.id === colunaFound.id ? { ...c, tarefas: [...c.tarefas, nova] } : c
    );

    writeProjetos(projetos);

    return nova;
  },

  async atualizar(tarefa: Tarefa): Promise<Tarefa> {
    const projetos = await projetoService.listar();
    for (const p of projetos) {
      for (const c of p.colunas) {
        const idx = c.tarefas.findIndex((t) => t.id === tarefa.id);
        if (idx !== -1) {
          c.tarefas[idx] = { ...c.tarefas[idx], ...tarefa };
          writeProjetos(projetos);
          return c.tarefas[idx];
        }
      }
    }
    throw new Error("Tarefa não encontrada para atualizar");
  },

  async remover(tarefaId: string): Promise<void> {
    const projetos = await projetoService.listar();
    for (const p of projetos) {
      for (const c of p.colunas) {
        const idx = c.tarefas.findIndex((t) => t.id === tarefaId);
        if (idx !== -1) {
          c.tarefas.splice(idx, 1);
          // reordenar
          c.tarefas = c.tarefas.map((t, i) => ({ ...t, ordem: i }));
          writeProjetos(projetos);
          return;
        }
      }
    }
    throw new Error("Tarefa não encontrada para remover");
  },

  async mover(dados: MoverTarefaDto): Promise<void> {
    const projetos = await projetoService.listar();

    let tarefaEncontrada: Tarefa | undefined;
    let projetoIdx = -1;

    projetos.forEach((p, pIdx) => {
      p.colunas.forEach((col) => {
        const tIdx = col.tarefas.findIndex((t) => t.id === dados.tarefaId);
        if (tIdx !== -1) {
          tarefaEncontrada = { ...col.tarefas[tIdx] };
          projetoIdx = pIdx;
          col.tarefas.splice(tIdx, 1);
        }
      });
    });

    if (!tarefaEncontrada) throw new Error("Tarefa não encontrada");
    const tarefa = tarefaEncontrada; // type narrowing helper

    const projeto = projetos[projetoIdx];
    const novaCol = projeto.colunas.find((c) => c.id === dados.novaColunaId);
    if (!novaCol) throw new Error("Coluna destino não encontrada");

    tarefa.colunaId = dados.novaColunaId;
    tarefa.ordem = dados.novaOrdem;

    novaCol.tarefas.splice(dados.novaOrdem, 0, tarefa);

    // reordenar ordens no projeto afetado
    projeto.colunas = projeto.colunas.map((c) => ({
      ...c,
      tarefas: c.tarefas.map((t, i) => ({ ...t, ordem: i })),
    }));

    writeProjetos(projetos);
  },

  async iniciarCronometro(tarefaId: string): Promise<Tarefa> {
    const projetos = await projetoService.listar();
    for (const p of projetos) {
      for (const c of p.colunas) {
        const t = c.tarefas.find((x) => x.id === tarefaId);
        if (t) {
          if (t.cronometroAtivo) return t;
          t.cronometroAtivo = true;
          t.cronometroIniciadoEm = new Date().toISOString();
          writeProjetos(projetos);
          return t;
        }
      }
    }
    throw new Error("Tarefa não encontrada para iniciar cronômetro");
  },

  async pararCronometro(tarefaId: string): Promise<Tarefa> {
    const projetos = await projetoService.listar();
    for (const p of projetos) {
      for (const c of p.colunas) {
        const t = c.tarefas.find((x) => x.id === tarefaId);
        if (t) {
          if (!t.cronometroAtivo) return t;
          const inicio = t.cronometroIniciadoEm
            ? new Date(t.cronometroIniciadoEm).getTime()
            : Date.now();
          const agora = Date.now();
          const delta = Math.floor((agora - inicio) / 1000);
          t.segundosDecorridos = (t.segundosDecorridos || 0) + delta;
          t.cronometroAtivo = false;
          t.cronometroIniciadoEm = null;
          writeProjetos(projetos);
          return t;
        }
      }
    }
    throw new Error("Tarefa não encontrada para parar cronômetro");
  },
};
