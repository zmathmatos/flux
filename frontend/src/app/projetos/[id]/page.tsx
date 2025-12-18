"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { authService } from "@/services/authService";
import { projetoService } from "@/services/projetoService";
import { colunaService } from "@/services/colunaService";
import { tarefaService } from "@/services/tarefaService";
import { signalRService } from "@/services/signalrService";
import { useKanbanStore } from "@/store/kanbanStore";
import { BoardKanban } from "@/components/BoardKanban";
import { ModalAdicionarColuna } from "@/components/ModalAdicionarColuna";
import { ModalAdicionarTarefa } from "@/components/ModalAdicionarTarefa";
import { ModalEditarTarefa } from "@/components/ModalEditarTarefa";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function ProjetoPage() {
  const params = useParams();
  const router = useRouter();
  const projetoId = params.id as string;

  const { setProjetoAtual, adicionarColuna, adicionarTarefa, projetoAtual } =
    useKanbanStore();

  const [modalColunaAberto, setModalColunaAberto] = useState(false);
  const [modalTarefaAberto, setModalTarefaAberto] = useState(false);
  const [colunaIdSelecionada, setColunaIdSelecionada] = useState<string>("");
  const [tarefaSelecionada, setTarefaSelecionada] = useState<any>(null);
  const [modalEditarAberto, setModalEditarAberto] = useState(false);

  useEffect(() => {
    if (!authService.estaAutenticado()) {
      router.push("/login");
    }
  }, [router]);

  const { data: projeto, isLoading } = useQuery({
    queryKey: ["projeto", projetoId],
    queryFn: () => projetoService.obterPorId(projetoId),
    enabled: !!projetoId && authService.estaAutenticado(),
  });

  useEffect(() => {
    if (projeto) {
      setProjetoAtual(projeto);
    }
  }, [projeto, setProjetoAtual]);

  useEffect(() => {
    const iniciarSignalR = async () => {
      try {
        await signalRService.iniciar();
        await signalRService.entrarNoProjeto(projetoId);

        signalRService.onTarefaMovida((tarefa) => {
          console.log("Tarefa movida:", tarefa);
        });

        signalRService.onTarefaCriada((tarefa) => {
          console.log("Tarefa criada:", tarefa);
        });
      } catch (error) {
        console.error("Erro ao iniciar SignalR:", error);
      }
    };

    if (projetoId) {
      iniciarSignalR();
    }

    return () => {
      if (projetoId) {
        signalRService.sairDoProjeto(projetoId);
      }
    };
  }, [projetoId]);

  const handleCriarColuna = async (dados: { nome: string }) => {
    try {
      const novaColuna = await colunaService.criar({
        nome: dados.nome,
        projetoId,
      });
      adicionarColuna(novaColuna);
      toast.success("Coluna criada com sucesso!");
    } catch (error) {
      toast.error("Erro ao criar coluna");
      throw error;
    }
  };

  const handleCriarTarefa = async (dados: any) => {
    try {
      const novaTarefa = await tarefaService.criar({
        ...dados,
        colunaId: colunaIdSelecionada,
      });
      adicionarTarefa(novaTarefa);
      toast.success("Tarefa criada com sucesso!");
    } catch (error) {
      toast.error("Erro ao criar tarefa");
      throw error;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!projetoAtual) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Projeto não encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/projetos"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                {projetoAtual.nome}
              </h1>
              {projetoAtual.descricao && (
                <p className="text-sm text-gray-600">
                  {projetoAtual.descricao}
                </p>
              )}
            </div>
          </div>
        </div>
      </header>

      <BoardKanban
        projetoId={projetoId}
        onAdicionarColuna={() => setModalColunaAberto(true)}
        onAdicionarTarefa={(colunaId) => {
          setColunaIdSelecionada(colunaId);
          setModalTarefaAberto(true);
        }}
        onTarefaClick={(tarefaId) => {
          // abrir modal de edição carregando tarefa do store
          const tarefa = projetoAtual?.colunas
            .flatMap((c) => c.tarefas)
            .find((t) => t.id === tarefaId);
          if (tarefa) {
            setTarefaSelecionada(tarefa);
            setModalEditarAberto(true);
          }
        }}
      />

      <ModalAdicionarColuna
        isOpen={modalColunaAberto}
        onClose={() => setModalColunaAberto(false)}
        onSubmit={handleCriarColuna}
      />

      <ModalAdicionarTarefa
        isOpen={modalTarefaAberto}
        onClose={() => setModalTarefaAberto(false)}
        onSubmit={handleCriarTarefa}
        colunaId={colunaIdSelecionada}
      />

      <ModalEditarTarefa
        isOpen={modalEditarAberto}
        onClose={() => setModalEditarAberto(false)}
        tarefa={tarefaSelecionada}
      />
    </div>
  );
}
