"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X } from "lucide-react";
import { PrioridadeTarefa } from "@/types";

const tarefaSchema = z.object({
  titulo: z
    .string()
    .min(1, "Título é obrigatório")
    .max(300, "Título muito longo"),
  descricao: z.string().optional(),
  prioridade: z.nativeEnum(PrioridadeTarefa),
  estimativaMin: z
    .number()
    .min(0, "Estimativa inválida")
    .optional()
    .or(z.string().optional()),
});

type TarefaFormData = z.infer<typeof tarefaSchema>;

interface ModalAdicionarTarefaProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (dados: TarefaFormData) => Promise<void>;
  colunaId: string;
}

export function ModalAdicionarTarefa({
  isOpen,
  onClose,
  onSubmit,
  colunaId,
}: ModalAdicionarTarefaProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TarefaFormData>({
    resolver: zodResolver(tarefaSchema),
    defaultValues: {
      prioridade: PrioridadeTarefa.Media,
    },
  });

  const handleFormSubmit = async (data: TarefaFormData) => {
    setIsLoading(true);
    try {
      await onSubmit(data);
      reset();
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="modal-content animate-bounce-in max-w-lg w-full">
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-primary-50 to-blue-50 rounded-t-lg">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Nova Tarefa</h2>
            <p className="text-sm text-gray-600 mt-1">
              Adicione uma tarefa ao quadro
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

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="p-6 space-y-5"
        >
          <div>
            <label
              htmlFor="titulo"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Título
            </label>
            <input
              id="titulo"
              type="text"
              {...register("titulo")}
              className="input"
              placeholder="Ex: Implementar autenticação"
              disabled={isLoading}
            />
            {errors.titulo && (
              <p className="text-red-500 text-sm mt-1">
                {errors.titulo.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="descricao"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Descrição
            </label>
            <textarea
              id="descricao"
              {...register("descricao")}
              className="input min-h-[100px]"
              placeholder="Descreva os detalhes da tarefa..."
              disabled={isLoading}
            />
            {errors.descricao && (
              <p className="text-red-500 text-sm mt-1">
                {errors.descricao.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="prioridade"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Prioridade
            </label>
            <select
              id="prioridade"
              {...register("prioridade", { valueAsNumber: true })}
              className="input"
              disabled={isLoading}
            >
              <option value={PrioridadeTarefa.Baixa}>Baixa</option>
              <option value={PrioridadeTarefa.Media}>Média</option>
              <option value={PrioridadeTarefa.Alta}>Alta</option>
              <option value={PrioridadeTarefa.Urgente}>Urgente</option>
            </select>
            {errors.prioridade && (
              <p className="text-red-500 text-sm mt-1">
                {errors.prioridade.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="estimativaMin"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Estimativa (minutos)
            </label>
            <input
              id="estimativaMin"
              type="number"
              {...register("estimativaMin", { valueAsNumber: true })}
              className="input"
              placeholder="Ex: 60"
              disabled={isLoading}
            />
            {errors.estimativaMin && (
              <p className="text-red-500 text-sm mt-1">
                {errors.estimativaMin.message}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={isLoading}
            >
              {isLoading ? "Criando..." : "Criar Tarefa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
