namespace KanbanFlow.API.Hubs;

using Microsoft.AspNetCore.SignalR;
using Microsoft.AspNetCore.Authorization;

[Authorize]
public class KanbanHub : Hub
{
    public async Task EntrarNoProjeto(string projetoId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, projetoId);
    }

    public async Task SairDoProjeto(string projetoId)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, projetoId);
    }

    public async Task TarefaMovida(string projetoId, object tarefa)
    {
        await Clients.Group(projetoId).SendAsync("TarefaMovida", tarefa);
    }

    public async Task TarefaCriada(string projetoId, object tarefa)
    {
        await Clients.Group(projetoId).SendAsync("TarefaCriada", tarefa);
    }

    public async Task TarefaAtualizada(string projetoId, object tarefa)
    {
        await Clients.Group(projetoId).SendAsync("TarefaAtualizada", tarefa);
    }

    public async Task TarefaRemovida(string projetoId, string tarefaId)
    {
        await Clients.Group(projetoId).SendAsync("TarefaRemovida", tarefaId);
    }

    public async Task ColunaCriada(string projetoId, object coluna)
    {
        await Clients.Group(projetoId).SendAsync("ColunaCriada", coluna);
    }
}
