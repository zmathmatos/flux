"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X } from "lucide-react";

const colunaSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
});

type ColunaFormData = z.infer<typeof colunaSchema>;

interface ModalAdicionarColunaProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (dados: ColunaFormData) => Promise<void>;
}

export function ModalAdicionarColuna({
  isOpen,
  onClose,
  onSubmit,
}: ModalAdicionarColunaProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ColunaFormData>({
    resolver: zodResolver(colunaSchema),
  });

  const handleFormSubmit = async (data: ColunaFormData) => {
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
      <div className="modal-content animate-bounce-in">
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Nova Coluna</h2>
            <p className="text-sm text-gray-600 mt-1">
              Organize seu projeto com colunas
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
              htmlFor="nome"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Nome da Coluna
            </label>
            <input
              id="nome"
              type="text"
              {...register("nome")}
              className="input"
              placeholder="Ex: Em Desenvolvimento"
              disabled={isLoading}
            />
            {errors.nome && (
              <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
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
              {isLoading ? "Criando..." : "Criar Coluna"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
