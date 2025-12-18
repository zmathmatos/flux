"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  TrendingUp,
  AlertCircle,
  Activity,
} from "lucide-react";
import { useKanbanStore } from "@/store/kanbanStore";
import { DashboardMetrics, Tarefa } from "@/types";
import Card from "./Card";
import Badge from "./Badge";

export default function Dashboard() {
  const { calcularMetricas, projetoAtual } = useKanbanStore();
  const [metricas, setMetricas] = useState<DashboardMetrics | null>(null);

  useEffect(() => {
    setMetricas(calcularMetricas());
  }, [calcularMetricas, projetoAtual]);

  if (!metricas) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Carregando métricas...</div>
      </div>
    );
  }

  const percentualConcluidas =
    metricas.totalTasks > 0
      ? Math.round((metricas.tasksConcluidas / metricas.totalTasks) * 100)
      : 0;

  const formatarTempo = (minutos: number) => {
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    return horas > 0 ? `${horas}h ${mins}m` : `${mins}m`;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total de Tarefas
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">
                {metricas.totalTasks}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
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
                {metricas.tasksConcluidas}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                {percentualConcluidas}% do total
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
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
                {metricas.tasksEmAndamento}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <Activity className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Tempo Total
              </p>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
                {formatarTempo(metricas.tempoTotalMinutos)}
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
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Produtividade Semanal
          </h3>
          <div className="space-y-3">
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(
              (dia, index) => (
                <div key={dia}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">
                      {dia}
                    </span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {metricas.produtividadeSemanal[index] || 0} tarefas
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min(
                          ((metricas.produtividadeSemanal[index] || 0) / 30) *
                            100,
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
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Tarefas por Prioridade
          </h3>
          <div className="space-y-4">
            {Object.entries(metricas.tarefasPorPrioridade).map(
              ([prioridade, count]) => {
                const labels = ["Baixa", "Média", "Alta", "Urgente"];
                const colors = [
                  "bg-gray-500",
                  "bg-blue-500",
                  "bg-yellow-500",
                  "bg-red-500",
                ];
                const textColors = [
                  "text-gray-600",
                  "text-blue-600",
                  "text-yellow-600",
                  "text-red-600",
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
                        <span
                          className={`font-semibold ${
                            textColors[parseInt(prioridade)]
                          } dark:opacity-90`}
                        >
                          {count}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className={`${
                            colors[parseInt(prioridade)]
                          } h-2 rounded-full transition-all`}
                          style={{
                            width: `${Math.min(
                              (count / metricas.totalTasks) * 100,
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

      {metricas.proximosVencimentos &&
        metricas.proximosVencimentos.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Próximos Vencimentos
            </h3>
            <div className="space-y-2">
              {metricas.proximosVencimentos.map((tarefa) => (
                <div
                  key={tarefa.id}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {tarefa.titulo}
                    </p>
                    {tarefa.dataVencimento && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Vence em{" "}
                        {new Date(tarefa.dataVencimento).toLocaleDateString(
                          "pt-BR"
                        )}
                      </p>
                    )}
                  </div>
                  <Badge variant="warning">Próximo</Badge>
                </div>
              ))}
            </div>
          </Card>
        )}
    </div>
  );
}
