"use client";

import { useEffect, useState } from "react";
import { useKanbanStore } from "@/store/kanbanStore";
import { Sidebar } from "@/components/Sidebar";
import { ProjetosBoard } from "@/components/ProjetosBoard";
import { mockProjetos } from "@/lib/mockData";
import { Plus } from "lucide-react";
import { ModalCriarProjeto } from "@/components/ModalCriarProjeto";
import { ModalGerenciarProjetos } from "@/components/ModalGerenciarProjetos";

export default function ProjetosPage() {
  const { projetoAtual, setProjetoAtual } = useKanbanStore();
  const [projetos] = useState(mockProjetos);

  useEffect(() => {
    if (!projetoAtual && projetos.length > 0) {
      setProjetoAtual(projetos[0]);
    }
  }, []);

  return (
    <div className="flex h-screen">
      <Sidebar />

      <main id="main" className="flex-1 flex flex-col overflow-hidden">
        <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Projetos
              </h1>
              {/* Modal-based project creation */}
              <div className="flex items-center gap-2">
                <ModalCriarProjeto />
                <ModalGerenciarProjetos />
              </div>
            </div>

            <div className="mt-4">
              {/* Projetos kanban board: arraste os cards entre as colunas para mudar status */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-gray-500">
                  Arraste um projeto para alterar seu status (Aberto / Andamento
                  / Concluído)
                </div>
                <div className="text-xs text-gray-400">
                  Atalho: pressione{" "}
                  <kbd className="px-1 py-0.5 bg-gray-100 rounded">N</kbd>
                </div>
              </div>

              <div>
                {/* Board de projetos */}
                <div>
                  {/* Renderizado client-side via componente */}
                  {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                  <ProjetosBoard />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
