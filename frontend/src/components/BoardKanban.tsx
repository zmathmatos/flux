"use client";

import { useState, useEffect } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useKanbanStore } from "@/store/kanbanStore";
import { ColunaKanban } from "./ColunaKanban";
import { TarefaCard } from "./TarefaCard";
import { Tarefa } from "@/types";
import { tarefaService } from "@/services/tarefaService";
import { toast } from "sonner";
import { Plus, Sparkles } from "lucide-react";

interface BoardKanbanProps {
  projetoId: string;
  onAdicionarColuna: () => void;
  onAdicionarTarefa: (colunaId: string) => void;
  onTarefaClick: (tarefaId: string) => void;
}

export function BoardKanban({
  projetoId,
  onAdicionarColuna,
  onAdicionarTarefa,
  onTarefaClick,
}: BoardKanbanProps) {
  const { projetoAtual, moverTarefa } = useKanbanStore();
  const [tarefaAtiva, setTarefaAtiva] = useState<Tarefa | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Atalho de teclado: 'c' para abrir modal de criar coluna
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const active = document.activeElement;
      if (
        active &&
        (active.tagName === "INPUT" ||
          active.tagName === "TEXTAREA" ||
          (active as HTMLElement).isContentEditable)
      )
        return;
      if (e.key.toLowerCase() === "c") {
        onAdicionarColuna();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onAdicionarColuna]);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const tarefaEncontrada = projetoAtual?.colunas
      .flatMap((c) => c.tarefas)
      .find((t) => t.id === active.id);
    setTarefaAtiva(tarefaEncontrada || null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setTarefaAtiva(null);

    if (!over || active.id === over.id) return;

    const tarefaId = active.id as string;
    let novaColunaId: string;
    let novaOrdem: number;

    const colunaDestino = projetoAtual?.colunas.find(
      (c) => c.id === over.id || c.tarefas.some((t) => t.id === over.id)
    );

    if (!colunaDestino) return;

    novaColunaId = colunaDestino.id;

    if (over.id === colunaDestino.id) {
      novaOrdem = colunaDestino.tarefas.length;
    } else {
      const tarefaDestinoIndex = colunaDestino.tarefas.findIndex(
        (t) => t.id === over.id
      );
      novaOrdem = tarefaDestinoIndex >= 0 ? tarefaDestinoIndex : 0;
    }

    moverTarefa(tarefaId, novaColunaId, novaOrdem);

    try {
      await tarefaService.mover({
        tarefaId,
        novaColunaId,
        novaOrdem,
      });
    } catch (error) {
      toast.error("Erro ao mover tarefa");
      console.error(error);
    }
  };

  if (!projetoAtual) {
    return (
      <div className="p-8 text-center text-gray-500">Carregando projeto...</div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="kanban-board flex gap-6 p-6 overflow-x-auto pb-8 scroll-smooth">
        {projetoAtual.colunas.map((coluna, index) => (
          <div
            key={coluna.id}
            style={{ animationDelay: `${index * 100}ms` }}
            className="animate-slide-in-left"
          >
            <ColunaKanban
              coluna={coluna}
              onAdicionarTarefa={onAdicionarTarefa}
              onTarefaClick={onTarefaClick}
            />
          </div>
        ))}

        <div className="animate-bounce-in">
          <button
            onClick={onAdicionarColuna}
            className="flex-shrink-0 w-80 bg-white/60 hover:bg-white border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center gap-3 text-gray-600 transition-all transform hover:-translate-y-1 hover:scale-105"
          >
            <Plus className="w-8 h-8 text-gray-600" />
            <span className="font-medium">Adicionar Coluna</span>
            <span className="text-xs text-gray-500">Pressione C para atalho</span>
          </button>
        </div>
      </div>

      <DragOverlay>
        {tarefaAtiva ? <TarefaCard tarefa={tarefaAtiva} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
