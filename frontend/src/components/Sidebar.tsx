"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Layout,
  Calendar,
  FileText,
  Settings,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useEffect, useState } from "react";
import { Projeto } from "@/types";
import { projetoService } from "@/services/projetoService";
import { useKanbanStore } from "@/store/kanbanStore";

export function Sidebar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { projetoAtual, setProjetoAtual } = useKanbanStore();
  const [projetos, setProjetos] = useState<Projeto[]>([]);

  useEffect(() => {
    projetoService.listar().then((p) => setProjetos(p));
    const handler = () => projetoService.listar().then((p) => setProjetos(p));
    window.addEventListener("projetos:updated", handler as EventListener);
    const storageHandler = (e: StorageEvent) => {
      if (e.key === "mock_projetos") projetoService.listar().then((p) => setProjetos(p));
    };
    window.addEventListener("storage", storageHandler);
    return () => {
      window.removeEventListener("projetos:updated", handler as EventListener);
      window.removeEventListener("storage", storageHandler);
    };
  }, []);

  const links = [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/projetos", icon: Layout, label: "Projetos" },
    { href: "/reunioes", icon: Calendar, label: "Reuniões" },
    { href: "/relatorios", icon: FileText, label: "Relatórios" },
  ];

  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Notion Clone
        </h1>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const isActive =
            pathname === link.href || pathname?.startsWith(link.href + "/");
          return (
            <div key={link.href}>
              <Link
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <link.icon className="w-5 h-5" />
                <span className="font-medium">{link.label}</span>
              </Link>

              {/* Submenu for projetos */}
              {link.href === "/projetos" && (
                <div className="mt-2 pl-8 space-y-1">
                  {projetos.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setProjetoAtual(p)}
                      className={`text-sm w-full text-left px-2 py-1 rounded-md transition-colors ${
                        projetoAtual?.id === p.id
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                      title={p.descricao}
                    >
                      <div className="flex items-center justify-between">
                        <span className="truncate">{p.nome}</span>
                        <span className="text-xs text-gray-400">{p.colunas.length}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-3 py-2 rounded-lg w-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
          <span className="font-medium">
            {theme === "dark" ? "Modo Claro" : "Modo Escuro"}
          </span>
        </button>
      </div>
    </aside>
  );
}
