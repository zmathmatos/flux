"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Projeto } from "@/types";
import { ProjetoCard } from "./ProjetoCard";

interface ColunaProjetosProps {
  id: string;
  nome: string;
  projetos: Projeto[];
  onProjetoClick?: (projetoId: string) => void;
  onEdit?: (projeto: Projeto) => void;
  onDelete?: (projetoId: string) => void;
}

export function ColunaProjetos({
  id,
  nome,
  projetos,
  onProjetoClick,
  onMoveShortcut,
  onEdit,
  onDelete,
}: ColunaProjetosProps & {
  onMoveShortcut?: (id: string, dir: "left" | "right") => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });

  const projetoIds = projetos.map((p) => p.id);

  return (
    <div
      role="list"
      aria-label={`${nome} projetos`}
      className={`kanban-column flex-shrink-0 w-96 p-4 ${
        isOver
          ? "bg-primary-50/60 border-2 border-dashed border-primary-300 rounded-lg"
          : ""
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{nome}</h3>
        <p className="text-xs text-gray-500">
          {projetos.length} projeto{projetos.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div ref={setNodeRef} className="space-y-3 min-h-[220px]">
        <SortableContext
          items={projetoIds}
          strategy={verticalListSortingStrategy}
        >
          {projetos.map((proj) => (
            <div key={proj.id} role="listitem">
              <ProjetoCard
                projeto={proj}
                onClick={() => onProjetoClick?.(proj.id)}
                onMoveShortcut={onMoveShortcut}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>
          ))}

          {isOver && (
            <div className="w-full h-16 border-2 border-dashed border-primary-300 rounded-md bg-white/60 flex items-center justify-center text-gray-500">
              <span>Solte para mover o projeto aqui</span>
            </div>
          )}
        </SortableContext>
      </div>
    </div>
  );
}
