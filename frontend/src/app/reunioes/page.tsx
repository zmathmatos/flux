"use client";

import { useEffect, useState } from "react";
import { useKanbanStore } from "@/store/kanbanStore";
import { Sidebar } from "@/components/Sidebar";
import { Reuniao } from "@/types";
import { mockReunioes } from "@/lib/mockData";
import Calendario from "@/components/Calendario";
import ListaReunioes from "@/components/ListaReunioes";
import ModalReuniao from "@/components/ModalReuniao";
import { Calendar, List } from "lucide-react";
import Button from "@/components/Button";

export default function ReunioesPage() {
  const { reunioes, adicionarReuniao, atualizarReuniao, removerReuniao } =
    useKanbanStore();
  const [modalAberto, setModalAberto] = useState(false);
  const [reuniaoSelecionada, setReuniaoSelecionada] = useState<
    Reuniao | undefined
  >();
  const [visualizacao, setVisualizacao] = useState<"calendario" | "lista">(
    "calendario"
  );

  useEffect(() => {
    if (reunioes.length === 0) {
      mockReunioes.forEach((r) => adicionarReuniao(r));
    }
  }, [reunioes.length, adicionarReuniao]);

  const handleSalvarReuniao = (dados: Partial<Reuniao>) => {
    if (reuniaoSelecionada) {
      atualizarReuniao({
        ...reuniaoSelecionada,
        ...dados,
      } as Reuniao);
    } else {
      adicionarReuniao({
        id: `reuniao-${Date.now()}`,
        status: "agendada",
        ...dados,
      } as Reuniao);
    }
    setModalAberto(false);
    setReuniaoSelecionada(undefined);
  };

  const handleNovaReuniao = () => {
    setReuniaoSelecionada(undefined);
    setModalAberto(true);
  };

  const handleEditarReuniao = (reuniao: Reuniao) => {
    setReuniaoSelecionada(reuniao);
    setModalAberto(true);
  };

  const handleExcluirReuniao = (reuniaoId: string) => {
    if (confirm("Deseja realmente excluir esta reunião?")) {
      removerReuniao(reuniaoId);
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Reuniões
            </h1>
            <div className="flex gap-2">
              <Button
                variant={
                  visualizacao === "calendario" ? "primary" : "secondary"
                }
                size="sm"
                onClick={() => setVisualizacao("calendario")}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Calendário
              </Button>
              <Button
                variant={visualizacao === "lista" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setVisualizacao("lista")}
              >
                <List className="w-4 h-4 mr-2" />
                Lista
              </Button>
            </div>
          </div>

          {visualizacao === "calendario" ? (
            <Calendario
              reunioes={reunioes}
              onNovaReuniao={handleNovaReuniao}
              onSelecionarReuniao={handleEditarReuniao}
            />
          ) : (
            <ListaReunioes
              reunioes={reunioes}
              onEditar={handleEditarReuniao}
              onExcluir={handleExcluirReuniao}
            />
          )}

          <ModalReuniao
            isOpen={modalAberto}
            onClose={() => {
              setModalAberto(false);
              setReuniaoSelecionada(undefined);
            }}
            onSave={handleSalvarReuniao}
            reuniao={reuniaoSelecionada}
          />
        </div>
      </main>
    </div>
  );
}
