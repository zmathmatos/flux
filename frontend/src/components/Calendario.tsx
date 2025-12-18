"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Reuniao, EventoCalendario } from "@/types";
import Button from "./Button";

interface CalendarioProps {
  reunioes: Reuniao[];
  onNovaReuniao: () => void;
  onSelecionarReuniao: (reuniao: Reuniao) => void;
}

export default function Calendario({
  reunioes,
  onNovaReuniao,
  onSelecionarReuniao,
}: CalendarioProps) {
  const [dataAtual, setDataAtual] = useState(new Date());

  const primeiroDiaMes = new Date(
    dataAtual.getFullYear(),
    dataAtual.getMonth(),
    1
  );
  const ultimoDiaMes = new Date(
    dataAtual.getFullYear(),
    dataAtual.getMonth() + 1,
    0
  );

  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const meses = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const mesAnterior = () => {
    setDataAtual(
      new Date(dataAtual.getFullYear(), dataAtual.getMonth() - 1, 1)
    );
  };

  const mesSeguinte = () => {
    setDataAtual(
      new Date(dataAtual.getFullYear(), dataAtual.getMonth() + 1, 1)
    );
  };

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const gerarDias = () => {
    const dias = [];
    const primeiroDiaSemana = primeiroDiaMes.getDay();

    for (let i = 0; i < primeiroDiaSemana; i++) {
      dias.push(null);
    }

    for (let dia = 1; dia <= ultimoDiaMes.getDate(); dia++) {
      dias.push(dia);
    }

    return dias;
  };

  const getReunioesDia = (dia: number) => {
    const dataComparacao = new Date(
      dataAtual.getFullYear(),
      dataAtual.getMonth(),
      dia
    );
    dataComparacao.setHours(0, 0, 0, 0);

    return reunioes.filter((reuniao) => {
      const dataReuniao = new Date(reuniao.dataInicio);
      dataReuniao.setHours(0, 0, 0, 0);
      return dataReuniao.getTime() === dataComparacao.getTime();
    });
  };

  const isHoje = (dia: number) => {
    const data = new Date(dataAtual.getFullYear(), dataAtual.getMonth(), dia);
    data.setHours(0, 0, 0, 0);
    return data.getTime() === hoje.getTime();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {meses[dataAtual.getMonth()]} {dataAtual.getFullYear()}
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={mesAnterior}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={mesSeguinte}>
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button variant="primary" size="sm" onClick={onNovaReuniao}>
            <Plus className="w-4 h-4 mr-1" />
            Nova
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {diasSemana.map((dia) => (
          <div
            key={dia}
            className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2"
          >
            {dia}
          </div>
        ))}

        {gerarDias().map((dia, index) => {
          if (dia === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const reunioesDia = getReunioesDia(dia);
          const ehHoje = isHoje(dia);

          return (
            <div
              key={dia}
              className={`aspect-square border rounded-lg p-2 ${
                ehHoje
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "border-gray-200 dark:border-gray-700"
              } hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer`}
            >
              <div
                className={`text-sm font-medium mb-1 ${
                  ehHoje
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-900 dark:text-gray-100"
                }`}
              >
                {dia}
              </div>
              <div className="space-y-1">
                {reunioesDia.slice(0, 2).map((reuniao) => (
                  <button
                    key={reuniao.id}
                    onClick={() => onSelecionarReuniao(reuniao)}
                    className="w-full text-left px-1 py-0.5 text-xs rounded truncate"
                    style={{ backgroundColor: reuniao.cor || "#3b82f6" }}
                    title={reuniao.titulo}
                  >
                    <span className="text-white font-medium">
                      {new Date(reuniao.dataInicio).toLocaleTimeString(
                        "pt-BR",
                        {
                          hour: "2-digit",
                          minute: "2-digit",
                        }
                      )}{" "}
                      {reuniao.titulo}
                    </span>
                  </button>
                ))}
                {reunioesDia.length > 2 && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 px-1">
                    +{reunioesDia.length - 2} mais
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
