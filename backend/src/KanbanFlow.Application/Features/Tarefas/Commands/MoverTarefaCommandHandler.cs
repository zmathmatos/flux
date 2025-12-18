namespace KanbanFlow.Application.Features.Tarefas.Commands;

using MediatR;
using KanbanFlow.Domain.Interfaces;

public class MoverTarefaCommandHandler : IRequestHandler<MoverTarefaCommand, Unit>
{
    private readonly IUnitOfWork _unitOfWork;

    public MoverTarefaCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<Unit> Handle(MoverTarefaCommand request, CancellationToken cancellationToken)
    {
        var tarefa = await _unitOfWork.Tarefas.ObterPorIdAsync(request.TarefaId);
        if (tarefa == null) throw new Exception("Tarefa não encontrada");

        var colunaAntigaId = tarefa.ColunaId;
        var ordemAntiga = tarefa.Ordem;

        tarefa.ColunaId = request.NovaColunaId;
        tarefa.Ordem = request.NovaOrdem;
        tarefa.AtualizadoEm = DateTime.UtcNow;

        if (colunaAntigaId == request.NovaColunaId)
        {
            var tarefasColuna = await _unitOfWork.Tarefas.ObterPorColunaAsync(request.NovaColunaId);
            foreach (var t in tarefasColuna.Where(t => t.Id != request.TarefaId))
            {
                if (ordemAntiga < request.NovaOrdem)
                {
                    if (t.Ordem > ordemAntiga && t.Ordem <= request.NovaOrdem)
                    {
                        t.Ordem--;
                        await _unitOfWork.Tarefas.AtualizarAsync(t);
                    }
                }
                else
                {
                    if (t.Ordem >= request.NovaOrdem && t.Ordem < ordemAntiga)
                    {
                        t.Ordem++;
                        await _unitOfWork.Tarefas.AtualizarAsync(t);
                    }
                }
            }
        }
        else
        {
            var tarefasColunaAntiga = await _unitOfWork.Tarefas.ObterPorColunaAsync(colunaAntigaId);
            foreach (var t in tarefasColunaAntiga.Where(t => t.Id != request.TarefaId && t.Ordem > ordemAntiga))
            {
                t.Ordem--;
                await _unitOfWork.Tarefas.AtualizarAsync(t);
            }

            var tarefasColunaNova = await _unitOfWork.Tarefas.ObterPorColunaAsync(request.NovaColunaId);
            foreach (var t in tarefasColunaNova.Where(t => t.Ordem >= request.NovaOrdem))
            {
                t.Ordem++;
                await _unitOfWork.Tarefas.AtualizarAsync(t);
            }
        }

        await _unitOfWork.Tarefas.AtualizarAsync(tarefa);
        await _unitOfWork.SalvarAlteracoesAsync();

        return Unit.Value;
    }
}
