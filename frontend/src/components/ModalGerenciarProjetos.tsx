"use client";

import { useState } from "react";
import { Modal } from "./Modal";
import { ProjetosBoard } from "./ProjetosBoard";

export function ModalGerenciarProjetos() {
  const [isOpen, setIsOpen] = useState(false);
  const abrir = () => setIsOpen(true);
  const fechar = () => setIsOpen(false);

  return (
    <>
      <button
        onClick={abrir}
        aria-haspopup="dialog"
        aria-label="Gerenciar projetos"
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors"
      >
        Gerenciar Projetos
      </button>

      <Modal isOpen={isOpen} onClose={fechar} title="Gerenciar Projetos" size="xl">
        <div className="p-2" data-testid="modal-content">
          <ProjetosBoard />
        </div>
      </Modal>
    </>
  );
}
