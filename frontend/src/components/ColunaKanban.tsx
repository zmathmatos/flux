"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Coluna as ColunaType } from "@/types";
import { TarefaCard } from "./TarefaCard";
import {
  Plus,
  MoreHorizontal,
  MoreVertical,
  CheckCircle,
  Clock,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useKanbanStore } from "@/store/kanbanStore";
import { colunaService } from "@/services/colunaService";
import { toast } from "sonner";

interface ColunaKanbanProps {
  coluna: ColunaType;
  onAdicionarTarefa: (colunaId: string) => void;
  onTarefaClick: (tarefaId: string) => void;
}

export function ColunaKanban({
  coluna,
  onAdicionarTarefa,
  onTarefaClick,
}: ColunaKanbanProps) {
  const { setNodeRef } = useDroppable({
    id: coluna.id,
  });

  const tarefaIds = coluna.tarefas.map((t) => t.id);
  const [showMenu, setShowMenu] = useState(false);
  const { removerColuna } = useKanbanStore();

  const getColumnIcon = (nome: string) => {
    const lowerNome = nome.toLowerCase();
    if (lowerNome.includes("backlog") || lowerNome.includes("fazer"))
      return <AlertCircle className="w-5 h-5 text-gray-500" />;
    if (lowerNome.includes("progresso") || lowerNome.includes("fazendo"))
      return <Clock className="w-5 h-5 text-blue-500" />;
    if (lowerNome.includes("feito") || lowerNome.includes("concluído"))
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    return <MoreHorizontal className="w-5 h-5 text-gray-500" />;
  };

  const handleDelete = async () => {
    if (confirm(`Tem certeza que deseja excluir a coluna "${coluna.nome}"?`)) {
      try {
        await colunaService.deletar(coluna.id);
        removerColuna(coluna.id);
        toast.success("Coluna excluída com sucesso!");
      } catch (error) {
        toast.error("Erro ao excluir coluna");
        console.error(error);
      }
    }
  };

  return (
    <div className="kanban-column flex-shrink-0 w-80 p-4 animate-slide-in-left">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {getColumnIcon(coluna.nome)}
          <div>
            <h3 className="font-semibold text-gray-900">{coluna.nome}</h3>
            <p className="text-xs text-gray-500">
              {coluna.tarefas.length} tarefa
              {coluna.tarefas.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onAdicionarTarefa(coluna.id)}
            className="btn-glow p-2 bg-primary-50 hover:bg-primary-100 rounded-md transition-transform hover:scale-105"
            title="Adicionar tarefa"
          >
            <Plus className="w-5 h-5 text-primary-600" />
          </button>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              title="Menu"
            >
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
                  <button
                    onClick={() => {
                      handleDelete();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Excluir Coluna
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div ref={setNodeRef} className="space-y-3 min-h-[200px]">
        <SortableContext
          items={tarefaIds}
          strategy={verticalListSortingStrategy}
        >
          {coluna.tarefas.map((tarefa, index) => (
            <div key={tarefa.id} style={{ animationDelay: `${index * 50}ms` }}>
              <TarefaCard
                tarefa={tarefa}
                onClick={() => onTarefaClick(tarefa.id)}
              />
            </div>
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
