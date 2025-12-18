"use client";

import {
  Calendar,
  MapPin,
  Users,
  Link as LinkIcon,
  Clock,
  Trash2,
  Edit2,
} from "lucide-react";
import { Reuniao } from "@/types";
import Card from "./Card";
import Badge from "./Badge";
import Button from "./Button";

interface ListaReunioesProps {
  reunioes: Reuniao[];
  onEditar: (reuniao: Reuniao) => void;
  onExcluir: (reuniaoId: string) => void;
}

export default function ListaReunioes({
  reunioes,
  onEditar,
  onExcluir,
}: ListaReunioesProps) {
  const reunioesOrdenadas = [...reunioes].sort(
    (a, b) =>
      new Date(a.dataInicio).getTime() - new Date(b.dataInicio).getTime()
  );

  const agrupadas = {
    hoje: [] as Reuniao[],
    proximos: [] as Reuniao[],
    passadas: [] as Reuniao[],
  };

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  reunioesOrdenadas.forEach((reuniao) => {
    const dataReuniao = new Date(reuniao.dataInicio);
    dataReuniao.setHours(0, 0, 0, 0);

    if (reuniao.status === "concluida" || reuniao.status === "cancelada") {
      agrupadas.passadas.push(reuniao);
    } else if (dataReuniao.getTime() === hoje.getTime()) {
      agrupadas.hoje.push(reuniao);
    } else if (dataReuniao > hoje) {
      agrupadas.proximos.push(reuniao);
    } else {
      agrupadas.passadas.push(reuniao);
    }
  });

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "em-andamento":
        return <Badge variant="primary">Em Andamento</Badge>;
      case "concluida":
        return <Badge variant="success">Concluída</Badge>;
      case "cancelada":
        return <Badge variant="danger">Cancelada</Badge>;
      default:
        return <Badge variant="default">Agendada</Badge>;
    }
  };

  const ReuniaoCard = ({ reuniao }: { reuniao: Reuniao }) => {
    const dataReuniao = new Date(reuniao.dataInicio);
    const dataFim = new Date(
      dataReuniao.getTime() + reuniao.duracaoMin * 60000
    );

    return (
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                {reuniao.titulo}
              </h3>
              {getStatusBadge(reuniao.status)}
            </div>
            {reuniao.descricao && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {reuniao.descricao}
              </p>
            )}
          </div>
          <div className="flex gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onEditar(reuniao)}
              title="Editar"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onExcluir(reuniao.id)}
              title="Excluir"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </Button>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>
              {dataReuniao.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>
              {dataReuniao.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              -{" "}
              {dataFim.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              ({reuniao.duracaoMin} min)
            </span>
          </div>

          {reuniao.local && (
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>{reuniao.local}</span>
            </div>
          )}

          {reuniao.link && (
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <LinkIcon className="w-4 h-4" />
              <a
                href={reuniao.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Acessar reunião
              </a>
            </div>
          )}

          {reuniao.participantes && reuniao.participantes.length > 0 && (
            <div className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
              <Users className="w-4 h-4 mt-0.5" />
              <span>{reuniao.participantes.join(", ")}</span>
            </div>
          )}
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-8">
      {agrupadas.hoje.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Hoje
          </h2>
          <div className="space-y-3">
            {agrupadas.hoje.map((reuniao) => (
              <ReuniaoCard key={reuniao.id} reuniao={reuniao} />
            ))}
          </div>
        </div>
      )}

      {agrupadas.proximos.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Próximas Reuniões
          </h2>
          <div className="space-y-3">
            {agrupadas.proximos.map((reuniao) => (
              <ReuniaoCard key={reuniao.id} reuniao={reuniao} />
            ))}
          </div>
        </div>
      )}

      {agrupadas.passadas.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Reuniões Passadas
          </h2>
          <div className="space-y-3">
            {agrupadas.passadas.map((reuniao) => (
              <ReuniaoCard key={reuniao.id} reuniao={reuniao} />
            ))}
          </div>
        </div>
      )}

      {reunioes.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            Nenhuma reunião agendada
          </p>
        </div>
      )}
    </div>
  );
}
