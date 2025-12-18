"use client";

import { useState, useEffect } from "react";
import { Modal } from "./Modal";
import { projetoService } from "@/services/projetoService";
import { toast } from "sonner";
import { useKanbanStore } from "@/store/kanbanStore";

export function ModalCriarProjeto() {
  const [isOpen, setIsOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(false);
  const { setProjetoAtual } = useKanbanStore();

  // open modal externally (keyboard shortcut / other components)
  useEffect(() => {
    const handler = () => setIsOpen(true);
    window.addEventListener(
      "projetos:open-create-modal",
      handler as EventListener
    );
    return () =>
      window.removeEventListener(
        "projetos:open-create-modal",
        handler as EventListener
      );
  }, []);

  const abrir = () => setIsOpen(true);
  const fechar = () => {
    setIsOpen(false);
    setNome("");
    setDescricao("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;
    setLoading(true);
    try {
      const novo = await projetoService.criar({
        nome: nome.trim(),
        descricao: descricao.trim(),
      });
      setProjetoAtual(novo);
      window.dispatchEvent(new CustomEvent("projetos:updated"));
      toast.success("Projeto criado");
      fechar();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao criar projeto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={abrir}
        aria-haspopup="dialog"
        aria-label="Abrir modal de criar projeto"
        aria-keyshortcuts="n"
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span className="hidden sm:inline">Novo Projeto</span>
      </button>

      <Modal isOpen={isOpen} onClose={fechar} title="Criar novo projeto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Nome do projeto
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="input"
              placeholder="Nome do projeto"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Descrição (opcional)
            </label>
            <textarea
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              className="input h-24"
              placeholder="Breve descrição"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={fechar}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              {loading ? "Criando..." : "Criar"}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
