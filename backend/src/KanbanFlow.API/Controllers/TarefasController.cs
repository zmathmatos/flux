namespace KanbanFlow.API.Controllers;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MediatR;
using KanbanFlow.Application.Features.Tarefas.Commands;
using KanbanFlow.Application.DTOs;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TarefasController : ControllerBase
{
    private readonly IMediator _mediator;

    public TarefasController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpPost]
    public async Task<ActionResult<TarefaDto>> CriarTarefa([FromBody] CriarTarefaCommand command)
    {
        var result = await _mediator.Send(command);
        return CreatedAtAction(nameof(CriarTarefa), new { id = result.Id }, result);
    }

    [HttpPut("mover")]
    public async Task<ActionResult> MoverTarefa([FromBody] MoverTarefaCommand command)
    {
        await _mediator.Send(command);
        return NoContent();
    }
}
