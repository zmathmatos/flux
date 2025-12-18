"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Trash, Play, Pause, Clock } from "lucide-react";
import { PrioridadeTarefa, Tarefa } from "@/types";
import { tarefaService } from "@/services/tarefaService";
import { useKanbanStore } from "@/store/kanbanStore";
import { toast } from "sonner";

const tarefaSchema = z.object({
  titulo: z.string().min(1).max(300),
  descricao: z.string().optional(),
  prioridade: z.nativeEnum(PrioridadeTarefa),
  estimativaMin: z.number().min(0).optional().or(z.string().optional()),
});

type FormData = z.infer<typeof tarefaSchema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  tarefa?: Tarefa | null;
}

export function ModalEditarTarefa({ isOpen, onClose, tarefa }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const { atualizarTarefa, removerTarefa, iniciarCronometro, pararCronometro } = useKanbanStore();
  const [segundosAtuais, setSegundosAtuais] = useState(0);

  const { register, handleSubmit, reset, formState } = useForm<FormData>({
    resolver: zodResolver(tarefaSchema),
  });

  useEffect(() => {
    if (tarefa) {
      reset({
        titulo: tarefa.titulo,
        descricao: tarefa.descricao,
        prioridade: tarefa.prioridade,
        estimativaMin: tarefa.estimativaMin,
      } as any);
      setSegundosAtuais(tarefa.segundosDecorridos || 0);
    }
  }, [tarefa, reset]);

  useEffect(() => {
    if (!tarefa?.cronometroAtivo || !tarefa?.cronometroIniciadoEm) {
      setSegundosAtuais(tarefa?.segundosDecorridos || 0);
      return;
    }

    const interval = setInterval(() => {
      const inicio = new Date(tarefa.cronometroIniciadoEm!).getTime();
      const agora = new Date().getTime();
      const segundosAdicionais = Math.floor((agora - inicio) / 1000);
      setSegundosAtuais((tarefa.segundosDecorridos || 0) + segundosAdicionais);
    }, 1000);

    return () => clearInterval(interval);
  }, [tarefa?.cronometroAtivo, tarefa?.cronometroIniciadoEm, tarefa?.segundosDecorridos]);

  if (!isOpen || !tarefa) return null;

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const estimativa = typeof data.estimativaMin === 'string' 
        ? parseInt(data.estimativaMin) || undefined
        : data.estimativaMin;
      
      const atualizado = await tarefaService.atualizar({ 
        ...tarefa, 
        ...data,
        estimativaMin: estimativa
      });
      atualizarTarefa(atualizado);
      toast.success("Tarefa atualizada com sucesso!");
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Erro ao atualizar tarefa");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
      setIsLoading(true);
      try {
        await tarefaService.remover(tarefa.id);
        removerTarefa(tarefa.id);
        toast.success("Tarefa excluída com sucesso!");
        onClose();
      } catch (err) {
        console.error(err);
        toast.error("Erro ao excluir tarefa");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const toggleCronometro = async () => {
    try {
      if (tarefa.cronometroAtivo) {
        const atualizado = await tarefaService.pararCronometro(tarefa.id);
        pararCronometro(tarefa.id);
        atualizarTarefa(atualizado);
        toast.success("Cronômetro pausado");
      } else {
        const atualizado = await tarefaService.iniciarCronometro(tarefa.id);
        iniciarCronometro(tarefa.id);
        atualizarTarefa(atualizado);
        toast.success("Cronômetro iniciado");
      }
    } catch (err) {
      console.error(err);
      toast.error("Erro ao controlar cronômetro");
    }
  };

  const formatarTempo = (segundos: number) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;
    return `${horas.toString().padStart(2, "0")}:${minutos
      .toString()
      .padStart(2, "0")}:${segs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="modal-content animate-bounce-in max-w-2xl w-full">
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-primary-50 to-blue-50 rounded-t-lg">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Editar Tarefa
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Modifique os dados da tarefa
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors hover:bg-gray-100 rounded-full p-1"
            aria-label="Fechar modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Título
            </label>
            <input {...register("titulo")} className="input" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrição
            </label>
            <textarea
              {...register("descricao")}
              className="input min-h-[100px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prioridade
              </label>
              <select
                {...register("prioridade", { valueAsNumber: true })}
                className="input"
              >
                <option value={PrioridadeTarefa.Baixa}>Baixa</option>
                <option value={PrioridadeTarefa.Media}>Média</option>
                <option value={PrioridadeTarefa.Alta}>Alta</option>
                <option value={PrioridadeTarefa.Urgente}>Urgente</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estimativa (minutos)
              </label>
              <input
                type="number"
                {...register("estimativaMin", { valueAsNumber: true })}
                className="input"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Cronômetro
              </label>
              <button
                type="button"
                onClick={toggleCronometro}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  tarefa.cronometroAtivo
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-green-600 hover:bg-green-700 text-white"
                }`}
              >
                {tarefa.cronometroAtivo ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pausar
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Iniciar
                  </>
                )}
              </button>
            </div>

            <div className="bg-gray-100 rounded-lg p-4 text-center">
              <div className="text-3xl font-mono font-bold text-gray-900">
                {formatarTempo(segundosAtuais)}
              </div>
              {tarefa.estimativaMin && tarefa.estimativaMin > 0 && (
                <div className="text-sm text-gray-600 mt-2">
                  Estimativa: {tarefa.estimativaMin} minutos
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleDelete}
              className="btn-secondary flex items-center gap-2"
            >
              <Trash className="w-4 h-4" />
              Excluir
            </button>

            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={isLoading}
            >
              {isLoading ? "Salvando..." : "Salvar alterações"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
