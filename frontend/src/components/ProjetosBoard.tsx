"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  DragOverlay,
  DragEndEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { useKanbanStore } from "@/store/kanbanStore";
import { Projeto } from "@/types";
import { ColunaProjetos } from "./ColunaProjetos";
import { ProjetoCard } from "./ProjetoCard";
import { projetoService } from "@/services/projetoService";
import { toast } from "sonner";
import { Modal } from "./Modal";

export function ProjetosBoard() {
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const { setProjetoAtual } = useKanbanStore();
  const [dragProjeto, setDragProjeto] = useState<Projeto | null>(null);
  const [editandoProjeto, setEditandoProjeto] = useState<Projeto | null>(null);
  const [nomeEdit, setNomeEdit] = useState("");
  const [descricaoEdit, setDescricaoEdit] = useState("");
  const [loading, setLoading] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  useEffect(() => {
    projetoService.listar().then((p) => setProjetos(p));

    const handler = () => projetoService.listar().then((p) => setProjetos(p));
    window.addEventListener("projetos:updated", handler as EventListener);
    // also listen to storage changes in other tabs
    const storageHandler = (e: StorageEvent) => {
      if (e.key === "mock_projetos")
        projetoService.listar().then((p) => setProjetos(p));
    };
    window.addEventListener("storage", storageHandler);
    return () => {
      window.removeEventListener("projetos:updated", handler as EventListener);
      window.removeEventListener("storage", storageHandler);
    };
  }, []);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const found = projetos.find((p) => p.id === active.id);
    setDragProjeto(found ?? null);
  };

  const moveProjetoKeyboard = async (
    projetoId: string,
    dir: "left" | "right"
  ) => {
    const statuses = ["aberto", "andamento", "concluido"] as const;
    const projeto = projetos.find((p) => p.id === projetoId);
    if (!projeto || !projeto.status) return;
    const curIdx = statuses.indexOf(projeto.status);
    const targetIdx = dir === "right" ? curIdx + 1 : curIdx - 1;
    if (targetIdx < 0 || targetIdx >= statuses.length) return;
    const targetStatus = statuses[targetIdx];

    const filtered = projetos
      .filter((p) => p.status === targetStatus)
      .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
    const novaOrdem = filtered.length;

    // optimistic
    const next = projetos.map((p) => ({ ...p }));
    const moving = next.find((p) => p.id === projetoId);
    if (!moving) return;
    moving.status = targetStatus;
    moving.ordem = novaOrdem;

    // normalize
    for (const s of statuses) {
      const group = next
        .filter((p) => p.status === s)
        .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
      group.forEach((p, i) => (p.ordem = i));
    }

    setProjetos(next);

    try {
      await projetoService.atualizarStatus(projetoId, targetStatus, novaOrdem);
      toast.success(
        `Projeto movido para ${
          targetStatus === "aberto"
            ? "Aberto"
            : targetStatus === "andamento"
            ? "Andamento"
            : "Concluído"
        }`
      );
    } catch (err) {
      console.error(err);
      toast.error("Erro ao mover projeto");
      projetoService.listar().then((p) => setProjetos(p));
    }
  };

  // Global shortcut: 'n' opens create modal
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const active = document.activeElement;
      // ignore when typing in inputs
      if (
        active &&
        (active.tagName === "INPUT" ||
          active.tagName === "TEXTAREA" ||
          (active as HTMLElement).isContentEditable)
      )
        return;
      if (e.key.toLowerCase() === "n") {
        window.dispatchEvent(new CustomEvent("projetos:open-create-modal"));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setDragProjeto(null);
    if (!over || active.id === over.id) return;

    const projetoId = active.id as string;

    // over.id can be a column id or another project id; detect column
    const columnIds = {
      aberto: "col-proj-aberto",
      andamento: "col-proj-andamento",
      concluido: "col-proj-concluido",
    };

    // find which column it was dropped into
    let targetStatus: "aberto" | "andamento" | "concluido" | null = null;
    if (over.id === columnIds.aberto) targetStatus = "aberto";
    if (over.id === columnIds.andamento) targetStatus = "andamento";
    if (over.id === columnIds.concluido) targetStatus = "concluido";

    // if over is a project id, use its status as target and compute new ordem based on its position
    if (!targetStatus) {
      const projOver = projetos.find((p) => p.id === over.id);
      if (projOver && projOver.status) {
        targetStatus = projOver.status;
      }
    }

    if (!targetStatus) return;

    // compute new order: if dropped over a project, place at that index; otherwise at end
    const filtered = projetos
      .filter((p) => p.status === targetStatus)
      .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
    let novaOrdem = filtered.length; // default append
    const overProj = projetos.find((p) => p.id === over.id);
    if (overProj && overProj.status === targetStatus) {
      novaOrdem = filtered.findIndex((p) => p.id === overProj.id);
      if (novaOrdem < 0) novaOrdem = filtered.length;
    }

    // optimistic UI
    const next = projetos.map((p) => ({ ...p }));
    const moving = next.find((p) => p.id === projetoId);
    if (!moving) return;
    moving.status = targetStatus;
    moving.ordem = novaOrdem;

    // fix ordens locally
    const groups = ["aberto", "andamento", "concluido"] as const;
    for (const s of groups) {
      const group = next
        .filter((p) => p.status === s)
        .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
      group.forEach((p, i) => (p.ordem = i));
    }

    setProjetos(next);

    try {
      await projetoService.atualizarStatus(projetoId, targetStatus, novaOrdem);
      toast.success(
        `Projeto movido para ${
          targetStatus === "aberto"
            ? "Aberto"
            : targetStatus === "andamento"
            ? "Andamento"
            : "Concluído"
        }`
      );
    } catch (err) {
      console.error(err);
      toast.error("Erro ao mover projeto");
      // rollback
      projetoService.listar().then((p) => setProjetos(p));
    }
  };

  const grouped = {
    aberto: projetos
      .filter((p) => p.status === "aberto")
      .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0)),
    andamento: projetos
      .filter((p) => p.status === "andamento")
      .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0)),
    concluido: projetos
      .filter((p) => p.status === "concluido")
      .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0)),
  };

  const handleEdit = (projeto: Projeto) => {
    setEditandoProjeto(projeto);
    setNomeEdit(projeto.nome);
    setDescricaoEdit(projeto.descricao || "");
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editandoProjeto || !nomeEdit.trim()) return;
    
    setLoading(true);
    try {
      await projetoService.atualizar(editandoProjeto.id, {
        nome: nomeEdit.trim(),
        descricao: descricaoEdit.trim(),
      });
      toast.success("Projeto atualizado");
      projetoService.listar().then((p) => setProjetos(p));
      setEditandoProjeto(null);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao atualizar projeto");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projetoId: string) => {
    try {
      await projetoService.remover(projetoId);
      toast.success("Projeto excluído");
      projetoService.listar().then((p) => setProjetos(p));
    } catch (err) {
      console.error(err);
      toast.error("Erro ao excluir projeto");
    }
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6 p-6 overflow-x-auto pb-8">
          <div className="animate-slide-in-left">
            <ColunaProjetos
              id="col-proj-aberto"
              nome="Aberto"
              projetos={grouped.aberto}
              onProjetoClick={(id) =>
                projetoService.obterPorId(id).then((p) => setProjetoAtual(p))
              }
              onMoveShortcut={moveProjetoKeyboard}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>

          <div className="animate-slide-in-left">
            <ColunaProjetos
              id="col-proj-andamento"
              nome="Andamento"
              projetos={grouped.andamento}
              onProjetoClick={(id) =>
                projetoService.obterPorId(id).then((p) => setProjetoAtual(p))
              }
              onMoveShortcut={moveProjetoKeyboard}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>

          <div className="animate-slide-in-left">
            <ColunaProjetos
              id="col-proj-concluido"
              nome="Concluído"
              projetos={grouped.concluido}
              onProjetoClick={(id) =>
                projetoService.obterPorId(id).then((p) => setProjetoAtual(p))
              }
              onMoveShortcut={moveProjetoKeyboard}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>

        <DragOverlay>
          {dragProjeto ? <ProjetoCard projeto={dragProjeto} /> : null}
        </DragOverlay>
      </DndContext>

      <Modal 
        isOpen={!!editandoProjeto} 
        onClose={() => setEditandoProjeto(null)} 
        title="Editar Projeto"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Nome do projeto
            </label>
            <input
              type="text"
              value={nomeEdit}
              onChange={(e) => setNomeEdit(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nome do projeto"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Descrição (opcional)
            </label>
            <textarea
              value={descricaoEdit}
              onChange={(e) => setDescricaoEdit(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
              placeholder="Breve descrição"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => setEditandoProjeto(null)}
              disabled={loading}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading || !nomeEdit.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
