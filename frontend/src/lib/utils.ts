import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPrioridadeLabel(prioridade: number): string {
  const labels: Record<number, string> = {
    0: "Baixa",
    1: "Média",
    2: "Alta",
    3: "Urgente",
  };
  return labels[prioridade] || "Desconhecida";
}

export function getPrioridadeColor(prioridade: number): string {
  const colors: Record<number, string> = {
    0: "bg-gray-100 text-gray-700",
    1: "bg-blue-100 text-blue-700",
    2: "bg-orange-100 text-orange-700",
    3: "bg-red-100 text-red-700",
  };
  return colors[prioridade] || "bg-gray-100 text-gray-700";
}

export function formatarData(data: string): string {
  const date = new Date(data);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
