"use client";

import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import Button from "./Button";

interface CronometroProps {
  tarefaId: string;
  cronometroAtivo?: boolean;
  cronometroIniciadoEm?: string | null;
  segundosDecorridos?: number;
  onIniciar: (tarefaId: string) => void;
  onParar: (tarefaId: string) => void;
  onReiniciar?: (tarefaId: string) => void;
}

export default function Cronometro({
  tarefaId,
  cronometroAtivo = false,
  cronometroIniciadoEm = null,
  segundosDecorridos = 0,
  onIniciar,
  onParar,
  onReiniciar,
}: CronometroProps) {
  const [tempo, setTempo] = useState(segundosDecorridos);

  useEffect(() => {
    setTempo(segundosDecorridos);
  }, [segundosDecorridos]);

  useEffect(() => {
    if (!cronometroAtivo || !cronometroIniciadoEm) return;

    const interval = setInterval(() => {
      const inicio = new Date(cronometroIniciadoEm).getTime();
      const agora = new Date().getTime();
      const segundosAtuais = Math.floor((agora - inicio) / 1000);
      setTempo(segundosDecorridos + segundosAtuais);
    }, 1000);

    return () => clearInterval(interval);
  }, [cronometroAtivo, cronometroIniciadoEm, segundosDecorridos]);

  const formatarTempo = (segundos: number) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(
      2,
      "0"
    )}:${String(segs).padStart(2, "0")}`;
  };

  return (
    <div className="flex items-center gap-2">
      <div className="font-mono text-sm font-semibold text-gray-700 dark:text-gray-300 min-w-[72px]">
        {formatarTempo(tempo)}
      </div>
      <div className="flex gap-1">
        {cronometroAtivo ? (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onParar(tarefaId)}
            title="Pausar"
          >
            <Pause className="w-3 h-3" />
          </Button>
        ) : (
          <Button
            size="sm"
            variant="primary"
            onClick={() => onIniciar(tarefaId)}
            title="Iniciar"
          >
            <Play className="w-3 h-3" />
          </Button>
        )}
        {onReiniciar && tempo > 0 && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onReiniciar(tarefaId)}
            title="Reiniciar"
          >
            <RotateCcw className="w-3 h-3" />
          </Button>
        )}
      </div>
    </div>
  );
}
