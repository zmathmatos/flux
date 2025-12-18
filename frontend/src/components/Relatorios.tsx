"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  TrendingUp,
  Clock,
  Target,
  Download,
  Filter,
} from "lucide-react";
import { useKanbanStore } from "@/store/kanbanStore";
import { RelatorioTask } from "@/types";
import Card from "./Card";
import Button from "./Button";

export default function Relatorios() {
  const { calcularRelatorio, projetoAtual } = useKanbanStore();
  const [relatorio, setRelatorio] = useState<RelatorioTask | null>(null);

  useEffect(() => {
    setRelatorio(calcularRelatorio());
  }, [calcularRelatorio, projetoAtual]);

  if (!relatorio) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Carregando relatório...</div>
      </div>
    );
  }

  const formatarTempo = (segundos: number) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    return horas > 0 ? `${horas}h ${minutos}m` : `${minutos}m`;
  };

  const exportarPDF = () => {
    console.log("Exportando relatório em PDF...");
  };

  const exportarExcel = () => {
    console.log("Exportando relatório em Excel...");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-3">
          <FileText className="w-8 h-8" />
          Relatórios
        </h1>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={exportarPDF}>
            <Download className="w-4 h-4 mr-2" />
            PDF
          </Button>
          <Button variant="secondary" size="sm" onClick={exportarExcel}>
            <Download className="w-4 h-4 mr-2" />
            Excel
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total de Tarefas
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">
                {relatorio.total}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Concluídas
              </p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
                {relatorio.concluidas}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {relatorio.total > 0
                  ? Math.round((relatorio.concluidas / relatorio.total) * 100)
                  : 0}
                % do total
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Em Andamento
              </p>
              <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">
                {relatorio.emAndamento}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Tempo Médio
              </p>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                {formatarTempo(relatorio.mediaTempoTask)}
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Tarefas por Coluna
          </h3>
          <div className="space-y-3">
            {Object.entries(relatorio.tarefasPorColuna).map(
              ([coluna, count]) => (
                <div key={coluna}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">
                      {coluna}
                    </span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {count}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min(
                          (count / relatorio.total) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Distribuição por Prioridade
          </h3>
          <div className="space-y-4">
            {Object.entries(relatorio.porPrioridade).map(
              ([prioridade, count]) => {
                const labels = ["Baixa", "Média", "Alta", "Urgente"];
                const colors = [
                  "bg-gray-500",
                  "bg-blue-500",
                  "bg-yellow-500",
                  "bg-red-500",
                ];

                return (
                  <div key={prioridade} className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        colors[parseInt(prioridade)]
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-400">
                          {labels[parseInt(prioridade)]}
                        </span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {count} ({Math.round((count / relatorio.total) * 100)}
                          %)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className={`${
                            colors[parseInt(prioridade)]
                          } h-2 rounded-full transition-all`}
                          style={{
                            width: `${Math.min(
                              (count / relatorio.total) * 100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Resumo de Tempo
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Tempo Total Registrado
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatarTempo(relatorio.tempoTotal)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Tempo Médio por Tarefa
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatarTempo(relatorio.mediaTempoTask)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Taxa de Conclusão
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {relatorio.total > 0
                ? Math.round((relatorio.concluidas / relatorio.total) * 100)
                : 0}
              %
            </p>
          </div>
        </div>
      </Card>

      {relatorio.tarefasPorTag &&
        Object.keys(relatorio.tarefasPorTag).length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Tarefas por Tag
            </h3>
            <div className="flex flex-wrap gap-3">
              {Object.entries(relatorio.tarefasPorTag).map(([tag, count]) => (
                <div
                  key={tag}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg"
                >
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {tag}
                  </span>
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    ({count})
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}
    </div>
  );
}
