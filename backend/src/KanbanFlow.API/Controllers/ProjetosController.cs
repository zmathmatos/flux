namespace KanbanFlow.API.Controllers;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MediatR;
using System.Security.Claims;
using KanbanFlow.Application.Features.Projetos.Commands;
using KanbanFlow.Application.Features.Projetos.Queries;
using KanbanFlow.Application.DTOs;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ProjetosController : ControllerBase
{
    private readonly IMediator _mediator;

    public ProjetosController(IMediator mediator)
    {
        _mediator = mediator;
    }

    private Guid ObterUsuarioId()
    {
        var usuarioIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        return Guid.Parse(usuarioIdClaim!);
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProjetoDto>>> ObterProjetos()
    {
        var query = new ObterProjetosQuery { UsuarioId = ObterUsuarioId() };
        var result = await _mediator.Send(query);
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ProjetoDto>> ObterProjeto(Guid id)
    {
        var query = new ObterProjetoPorIdQuery { Id = id };
        var result = await _mediator.Send(query);

        if (result == null)
            return NotFound(new { mensagem = "Projeto não encontrado" });

        return Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<ProjetoDto>> CriarProjeto([FromBody] CriarProjetoCommand command)
    {
        command.UsuarioId = ObterUsuarioId();
        var result = await _mediator.Send(command);
        return CreatedAtAction(nameof(ObterProjeto), new { id = result.Id }, result);
    }
}
