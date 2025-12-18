"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Tarefa as TarefaType, PrioridadeTarefa } from "@/types";
import { getPrioridadeLabel, getPrioridadeColor } from "@/lib/utils";
import {
  GripVertical,
  MessageCircle,
  Clock,
  Calendar,
  User,
} from "lucide-react";
import { useKanbanStore } from "@/store/kanbanStore";
import Badge from "./Badge";
import Cronometro from "./Cronometro";

interface TarefaCardProps {
  tarefa: TarefaType;
  onClick?: () => void;
}

export function TarefaCard({ tarefa, onClick }: TarefaCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tarefa.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  const { iniciarCronometro, pararCronometro } = useKanbanStore();

  const getBadgeVariant = (prioridade: PrioridadeTarefa) => {
    switch (prioridade) {
      case PrioridadeTarefa.Urgente:
        return "danger";
      case PrioridadeTarefa.Alta:
        return "warning";
      case PrioridadeTarefa.Media:
        return "primary";
      default:
        return "default";
    }
  };

  const formatarData = (data: string) => {
    const date = new Date(data);
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
  };

  const isVencida = tarefa.dataVencimento && new Date(tarefa.dataVencimento) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start gap-2">
        <div
          {...attributes}
          {...listeners}
          className="mt-1 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <GripVertical className="w-4 h-4 text-gray-400" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-1 line-clamp-2">
            {tarefa.titulo}
          </h4>
          
          {tarefa.descricao && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
              {tarefa.descricao}
            </p>
          )}

          <div className="mb-2">
            <Badge variant={getBadgeVariant(tarefa.prioridade)}>
              {getPrioridadeLabel(tarefa.prioridade)}
            </Badge>
          </div>

          <div className="space-y-1.5">
            {tarefa.estimativaMin && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                <Clock className="w-3 h-3" />
                <span>Estimativa: {tarefa.estimativaMin}min</span>
              </div>
            )}

            {tarefa.responsavel && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                <User className="w-3 h-3" />
                <span>{tarefa.responsavel}</span>
              </div>
            )}

            {tarefa.dataVencimento && (
              <div className={`flex items-center gap-1.5 text-xs ${isVencida ? "text-red-600 dark:text-red-400 font-medium" : "text-gray-600 dark:text-gray-400"}`}>
                <Calendar className="w-3 h-3" />
                <span>{formatarData(tarefa.dataVencimento)}</span>
                {isVencida && <span>(Vencida)</span>}
              </div>
            )}

            {tarefa.comentarios && tarefa.comentarios.length > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                <MessageCircle className="w-3 h-3" />
                <span>{tarefa.comentarios.length}</span>
              </div>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
            <Cronometro
              tarefaId={tarefa.id}
              cronometroAtivo={tarefa.cronometroAtivo}
              cronometroIniciadoEm={tarefa.cronometroIniciadoEm}
              segundosDecorridos={tarefa.segundosDecorridos}
              onIniciar={iniciarCronometro}
              onParar={pararCronometro}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
        const agora = Date.now();
        const delta = Math.floor((agora - inicio) / 1000);
        setSegundosVisiveis((tarefa.segundosDecorridos || 0) + delta);
      } else {
        setSegundosVisiveis(tarefa.segundosDecorridos || 0);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, [
    tarefa.cronometroAtivo,
    tarefa.cronometroIniciadoEm,
    tarefa.segundosDecorridos,
  ]);

  const handleStart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const atualizado = await tarefaService.iniciarCronometro(tarefa.id);
      atualizarTarefa(atualizado);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStop = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const atualizado = await tarefaService.pararCronometro(tarefa.id);
      atualizarTarefa(atualizado);
    } catch (err) {
      console.error(err);
    }
  };

  const accent = (() => {
    switch (tarefa.prioridade) {
      case 3:
        return "bg-red-500";
      case 2:
        return "bg-orange-500";
      case 1:
        return "bg-blue-500";
      default:
        return "bg-gray-400";
    }
  })();

  const priorityIcon = (() => {
    switch (tarefa.prioridade) {
      case 3:
        return <AlertTriangle className="w-3 h-3" />;
      case 2:
        return <Clock className="w-3 h-3" />;
      case 1:
        return <div className="w-3 h-3 rounded-full bg-blue-500" />;
      default:
        return <div className="w-3 h-3 rounded-full bg-gray-400" />;
    }
  })();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="task-card group animate-fade-in-up cursor-pointer"
      onClick={onClick}
    >
      {/* Priority indicator bar */}
      <div className={`priority-indicator ${accent}`} />

      <div className="flex items-start gap-3 pl-4">
        <button
          className="drag-handle mt-1"
          {...attributes}
          {...listeners}
          aria-label="Mover tarefa"
        >
          <GripVertical className="w-4 h-4 text-gray-500" />
        </button>

        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 mb-1 truncate group-hover:text-primary-600 transition-colors">
            {tarefa.titulo}
          </h4>

          {tarefa.descricao && (
            <p className="text-sm text-gray-600 mb-3 opacity-80 transition-opacity duration-200 group-hover:opacity-100 line-clamp-2">
              {tarefa.descricao}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`tarefa-priority-pill ${getPrioridadeColor(
                  tarefa.prioridade
                )} flex items-center gap-1`}
              >
                {priorityIcon}
                {getPrioridadeLabel(tarefa.prioridade)}
              </span>

              {tarefa.comentarios.length > 0 && (
                <span className="comment-bubble">
                  <MessageCircle className="w-3 h-3" />
                  <span className="text-xs text-gray-700">
                    {tarefa.comentarios.length}
                  </span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {tarefa.estimativaMin && (
                <div className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  {tarefa.estimativaMin}m
                </div>
              )}

              <div className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full flex items-center gap-2">
                <Clock className="w-3 h-3" />
                <span>{formatSeconds(segundosVisiveis)}</span>
              </div>

              {tarefa.cronometroAtivo ? (
                <button
                  onClick={handleStop}
                  className="p-1 rounded-md hover:bg-gray-100"
                >
                  <StopCircle className="w-4 h-4 text-red-500" />
                </button>
              ) : (
                <button
                  onClick={handleStart}
                  className="p-1 rounded-md hover:bg-gray-100"
                >
                  <Play className="w-4 h-4 text-green-600" />
                </button>
              )}

              {tarefa.prioridade === 3 && (
                <div className="w-2 h-2 rounded-full bg-red-500 pulse-urgent" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatSeconds(sec = 0) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}
