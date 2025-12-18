"use client";

import { useState, useEffect } from "react";
import {
  X,
  Calendar,
  Users,
  MapPin,
  Link as LinkIcon,
  Clock,
} from "lucide-react";
import { Reuniao } from "@/types";
import Button from "./Button";
import Input from "./Input";
import Textarea from "./Textarea";
import Select from "./Select";

interface ModalReuniaoProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (reuniao: Partial<Reuniao>) => void;
  reuniao?: Reuniao;
}

export default function ModalReuniao({
  isOpen,
  onClose,
  onSave,
  reuniao,
}: ModalReuniaoProps) {
  const [formData, setFormData] = useState({
    titulo: "",
    descricao: "",
    dataInicio: "",
    duracaoMin: 30,
    local: "",
    link: "",
    participantes: "",
    recorrencia: "nenhuma" as "nenhuma" | "diaria" | "semanal" | "mensal",
    lembrete: 15,
  });

  useEffect(() => {
    if (reuniao) {
      setFormData({
        titulo: reuniao.titulo,
        descricao: reuniao.descricao || "",
        dataInicio: reuniao.dataInicio.slice(0, 16),
        duracaoMin: reuniao.duracaoMin,
        local: reuniao.local || "",
        link: reuniao.link || "",
        participantes: reuniao.participantes?.join(", ") || "",
        recorrencia: reuniao.recorrencia || "nenhuma",
        lembrete: reuniao.lembrete || 15,
      });
    } else {
      const agora = new Date();
      agora.setMinutes(0, 0, 0);
      setFormData({
        titulo: "",
        descricao: "",
        dataInicio: agora.toISOString().slice(0, 16),
        duracaoMin: 30,
        local: "",
        link: "",
        participantes: "",
        recorrencia: "nenhuma",
        lembrete: 15,
      });
    }
  }, [reuniao, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...reuniao,
      ...formData,
      dataInicio: new Date(formData.dataInicio).toISOString(),
      participantes: formData.participantes
        .split(",")
        .map((p) => p.trim())
        .filter((p) => p),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {reuniao ? "Editar Reunião" : "Nova Reunião"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Título"
            value={formData.titulo}
            onChange={(e) =>
              setFormData({ ...formData, titulo: e.target.value })
            }
            required
            fullWidth
            placeholder="Nome da reunião"
          />

          <Textarea
            label="Descrição"
            value={formData.descricao}
            onChange={(e) =>
              setFormData({ ...formData, descricao: e.target.value })
            }
            fullWidth
            placeholder="Detalhes da reunião"
            rows={3}
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <Calendar className="w-4 h-4 inline mr-1" />
                Data e Hora
              </label>
              <input
                type="datetime-local"
                value={formData.dataInicio}
                onChange={(e) =>
                  setFormData({ ...formData, dataInicio: e.target.value })
                }
                required
                className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <Clock className="w-4 h-4 inline mr-1" />
                Duração (minutos)
              </label>
              <input
                type="number"
                value={formData.duracaoMin}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    duracaoMin: parseInt(e.target.value),
                  })
                }
                required
                min="5"
                step="5"
                className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <MapPin className="w-4 h-4 inline mr-1" />
                Local
              </label>
              <input
                type="text"
                value={formData.local}
                onChange={(e) =>
                  setFormData({ ...formData, local: e.target.value })
                }
                placeholder="Sala, endereço..."
                className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <LinkIcon className="w-4 h-4 inline mr-1" />
                Link da Reunião
              </label>
              <input
                type="text"
                value={formData.link}
                onChange={(e) =>
                  setFormData({ ...formData, link: e.target.value })
                }
                placeholder="https://meet.google.com/..."
                className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <Users className="w-4 h-4 inline mr-1" />
              Participantes
            </label>
            <input
              type="text"
              value={formData.participantes}
              onChange={(e) =>
                setFormData({ ...formData, participantes: e.target.value })
              }
              placeholder="Separados por vírgula"
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Recorrência"
              value={formData.recorrencia}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  recorrencia: e.target.value as any,
                })
              }
              fullWidth
              options={[
                { value: "nenhuma", label: "Não se repete" },
                { value: "diaria", label: "Diariamente" },
                { value: "semanal", label: "Semanalmente" },
                { value: "mensal", label: "Mensalmente" },
              ]}
            />

            <Select
              label="Lembrete (minutos antes)"
              value={formData.lembrete}
              onChange={(e) =>
                setFormData({ ...formData, lembrete: parseInt(e.target.value) })
              }
              fullWidth
              options={[
                { value: 0, label: "Sem lembrete" },
                { value: 5, label: "5 minutos" },
                { value: 10, label: "10 minutos" },
                { value: 15, label: "15 minutos" },
                { value: 30, label: "30 minutos" },
                { value: 60, label: "1 hora" },
                { value: 120, label: "2 horas" },
              ]}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button variant="secondary" onClick={onClose} type="button">
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {reuniao ? "Salvar" : "Criar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
