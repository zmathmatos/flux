namespace KanbanFlow.API.Controllers;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MediatR;
using KanbanFlow.Application.Features.Colunas.Commands;
using KanbanFlow.Application.DTOs;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ColunasController : ControllerBase
{
    private readonly IMediator _mediator;

    public ColunasController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpPost]
    public async Task<ActionResult<ColunaDto>> CriarColuna([FromBody] CriarColunaCommand command)
    {
        var result = await _mediator.Send(command);
        return CreatedAtAction(nameof(CriarColuna), new { id = result.Id }, result);
    }
}
