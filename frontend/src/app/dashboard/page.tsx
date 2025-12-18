"use client";

import { useEffect } from "react";
import { useKanbanStore } from "@/store/kanbanStore";
import { Sidebar } from "@/components/Sidebar";
import { mockProjetos, mockReunioes } from "@/lib/mockData";
import Dashboard from "@/components/Dashboard";

export default function DashboardPage() {
  const { projetoAtual, setProjetoAtual, reunioes } = useKanbanStore();

  useEffect(() => {
    if (!projetoAtual && mockProjetos.length > 0) {
      setProjetoAtual(mockProjetos[0]);
    }

    if (reunioes.length === 0) {
      mockReunioes.forEach((r) =>
        useKanbanStore.getState().adicionarReuniao(r)
      );
    }
  }, [projetoAtual, reunioes, setProjetoAtual]);

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900">
        <div className="p-8">
          <Dashboard />
        </div>
      </main>
    </div>
  );
}
