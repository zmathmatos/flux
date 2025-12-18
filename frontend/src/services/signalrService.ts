// SignalR stub for demo environment - no external connections

export class SignalRService {
  async iniciar(): Promise<void> {
    // no-op for demo
    return;
  }

  async entrarNoProjeto(_projetoId: string): Promise<void> {
    // no-op
    return;
  }

  async sairDoProjeto(_projetoId: string): Promise<void> {
    // no-op
    return;
  }

  onTarefaMovida(_callback: (tarefa: any) => void): void {
    // no-op
  }

  onTarefaCriada(_callback: (tarefa: any) => void): void {
    // no-op
  }

  onTarefaAtualizada(_callback: (tarefa: any) => void): void {
    // no-op
  }

  onTarefaRemovida(_callback: (tarefaId: string) => void): void {
    // no-op
  }

  onColunaCriada(_callback: (coluna: any) => void): void {
    // no-op
  }

  async parar(): Promise<void> {
    // no-op
    return;
  }
}

export const signalRService = new SignalRService();
