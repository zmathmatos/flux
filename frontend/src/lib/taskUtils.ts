import { Projeto, Tarefa, Coluna, PrioridadeTarefa } from "@/types";

export function calcularEstatisticas(projeto: Projeto | null) {
  if (!projeto) {
    return {
      totalTarefas: 0,
      tarefasConcluidas: 0,
      tarefasEmAndamento: 0,
      tarefasAbertas: 0,
      tempoTotalSegundos: 0,
      tempoMedioSegundos: 0,
      produtividade: 0,
    };
  }

  const tarefas = projeto.colunas.flatMap((c) => c.tarefas);
  const colunasConcluidas = projeto.colunas.filter((c) =>
    /conclu/i.test(c.nome)
  );
  const colunasAndamento = projeto.colunas.filter((c) =>
    /andamento|progress/i.test(c.nome)
  );

  const tarefasConcluidas = tarefas.filter((t) =>
    colunasConcluidas.some((c) => c.id === t.colunaId)
  ).length;

  const tarefasEmAndamento = tarefas.filter((t) =>
    colunasAndamento.some((c) => c.id === t.colunaId)
  ).length;

  const tempoTotal = tarefas.reduce(
    (acc, t) => acc + (t.segundosDecorridos || 0),
    0
  );
  const tempoMedio = tarefas.length > 0 ? tempoTotal / tarefas.length : 0;
  const produtividade =
    tarefas.length > 0 ? (tarefasConcluidas / tarefas.length) * 100 : 0;

  return {
    totalTarefas: tarefas.length,
    tarefasConcluidas,
    tarefasEmAndamento,
    tarefasAbertas: tarefas.length - tarefasConcluidas - tarefasEmAndamento,
    tempoTotalSegundos: tempoTotal,
    tempoMedioSegundos: tempoMedio,
    produtividade,
  };
}

export function formatarSegundos(segundos: number): string {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segs = segundos % 60;

  if (horas > 0) {
    return `${horas}h ${minutos}m`;
  } else if (minutos > 0) {
    return `${minutos}m ${segs}s`;
  } else {
    return `${segs}s`;
  }
}

export function obterCorPrioridade(prioridade: PrioridadeTarefa): string {
  switch (prioridade) {
    case PrioridadeTarefa.Baixa:
      return "green";
    case PrioridadeTarefa.Media:
      return "yellow";
    case PrioridadeTarefa.Alta:
      return "orange";
    case PrioridadeTarefa.Urgente:
      return "red";
    default:
      return "gray";
  }
}

export function obterNomePrioridade(prioridade: PrioridadeTarefa): string {
  switch (prioridade) {
    case PrioridadeTarefa.Baixa:
      return "Baixa";
    case PrioridadeTarefa.Media:
      return "Média";
    case PrioridadeTarefa.Alta:
      return "Alta";
    case PrioridadeTarefa.Urgente:
      return "Urgente";
    default:
      return "Normal";
  }
}

export function gerarIdUnico(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function ordenarTarefasPorPrioridade(tarefas: Tarefa[]): Tarefa[] {
  return [...tarefas].sort((a, b) => {
    if (b.prioridade !== a.prioridade) {
      return b.prioridade - a.prioridade;
    }
    return a.ordem - b.ordem;
  });
}

export function filtrarTarefasPorTexto(
  tarefas: Tarefa[],
  texto: string
): Tarefa[] {
  if (!texto.trim()) return tarefas;

  const textoLower = texto.toLowerCase();
  return tarefas.filter(
    (t) =>
      t.titulo.toLowerCase().includes(textoLower) ||
      t.descricao?.toLowerCase().includes(textoLower)
  );
}
