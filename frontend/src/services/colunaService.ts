import { Coluna, CriarColunaDto } from "@/types";
import { projetoService, writeProjetos } from "./projetoService";

export const colunaService = {
  async criar(dados: CriarColunaDto): Promise<Coluna> {
    const projeto = await projetoService.obterPorId(dados.projetoId);
    const nova: Coluna = {
      id: `col-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      nome: dados.nome,
      ordem: projeto.colunas.length,
      projetoId: dados.projetoId,
      tarefas: [],
    };
    projeto.colunas.push(nova);

    // persist
    const projetos = await projetoService.listar();
    const idx = projetos.findIndex((p) => p.id === projeto.id);
    projetos[idx] = projeto;
    writeProjetos(projetos);

    return nova;
  },

  async deletar(colunaId: string): Promise<void> {
    const projetos = await projetoService.listar();
    
    for (const projeto of projetos) {
      const colunaIndex = projeto.colunas.findIndex((c) => c.id === colunaId);
      if (colunaIndex !== -1) {
        projeto.colunas.splice(colunaIndex, 1);
        const idx = projetos.findIndex((p) => p.id === projeto.id);
        projetos[idx] = projeto;
        writeProjetos(projetos);
        return;
      }
    }
    
    throw new Error("Coluna não encontrada");
  },
};
