"use client";

import { useEffect } from "react";
import { useKanbanStore } from "@/store/kanbanStore";
import { Sidebar } from "@/components/Sidebar";
import { mockProjetos } from "@/lib/mockData";
import Relatorios from "@/components/Relatorios";

export default function RelatoriosPage() {
  const { projetoAtual, setProjetoAtual } = useKanbanStore();

  useEffect(() => {
    if (!projetoAtual && mockProjetos.length > 0) {
      setProjetoAtual(mockProjetos[0]);
    }
  }, [projetoAtual, setProjetoAtual]);

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900">
        <div className="p-8">
          <Relatorios />
        </div>
      </main>
    </div>
  );
}
