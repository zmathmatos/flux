"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Projeto } from "@/types";
import { Calendar, FileText, CheckCircle, Clock, Edit2, Trash2, GripVertical } from "lucide-react";

interface ProjetoCardProps {
  projeto: Projeto;
  onClick?: () => void;
  onEdit?: (projeto: Projeto) => void;
  onDelete?: (projetoId: string) => void;
}

export function ProjetoCard({
  projeto,
  onClick,
  onMoveShortcut,
  onEdit,
  onDelete,
}: ProjetoCardProps & {
  onMoveShortcut?: (id: string, dir: "left" | "right") => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: projeto.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "aberto":
        return (
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
            Aberto
          </span>
        );
      case "andamento":
        return (
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
            Andamento
          </span>
        );
      case "concluido":
        return (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
            Concluído
          </span>
        );
      default:
        return null;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick?.();
    }

    // Ctrl+ArrowRight / Ctrl+ArrowLeft to move between columns
    if (
      (e.ctrlKey || e.metaKey) &&
      (e.key === "ArrowRight" || e.key === "ArrowLeft")
    ) {
      e.preventDefault();
      if (onMoveShortcut) {
        onMoveShortcut(projeto.id, e.key === "ArrowRight" ? "right" : "left");
      }
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      role="listitem"
      tabIndex={0}
      aria-label={`Projeto ${projeto.nome}`}
      onKeyDown={handleKeyDown}
      className="project-card bg-white rounded-lg shadow p-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold text-gray-900 truncate">
            {projeto.nome}
          </h4>
          {projeto.descricao && (
            <p className="text-sm text-gray-500 line-clamp-2">
              {projeto.descricao}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2">
          <div className="flex flex-col items-end gap-2 flex-1">
            {getStatusBadge(projeto.status)}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(projeto);
              }}
              className="p-1.5 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors"
              aria-label="Editar projeto"
              title="Editar projeto"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Deseja realmente excluir o projeto "${projeto.nome}"?`)) {
                  onDelete?.(projeto.id);
                }
              }}
              className="p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
              aria-label="Excluir projeto"
              title="Excluir projeto"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              {...attributes}
              {...listeners}
              aria-label="Mover projeto"
              className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-grab active:cursor-grabbing"
              onClick={(e) => e.stopPropagation()}
              title="Arrastar para mover"
            >
              <GripVertical className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
