using Application.DTOs;
using Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Presentation.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class RegistrosFotograficosController : ControllerBase
{
    private readonly IRegistroFotograficoService _service;

    public RegistrosFotograficosController(IRegistroFotograficoService service)
    {
        _service = service;
    }

    [HttpGet("paciente/{idPaciente}")]
    public async Task<ActionResult<IEnumerable<RegistroFotograficoDto>>> GetByPaciente(int idPaciente)
    {
        var fotos = await _service.GetByPacienteIdAsync(idPaciente);
        return Ok(fotos);
    }

    [HttpGet("entrada/{idEntrada}")]
    public async Task<ActionResult<IEnumerable<RegistroFotograficoDto>>> GetByEntrada(int idEntrada)
    {
        var fotos = await _service.GetByEntradaIdAsync(idEntrada);
        return Ok(fotos);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<RegistroFotograficoDto>> GetById(int id)
    {
        var foto = await _service.GetByIdAsync(id);
        if (foto == null) return NotFound();
        return Ok(foto);
    }

    [HttpPost]
    public async Task<ActionResult<RegistroFotograficoDto>> Create([FromBody] CreateRegistroFotograficoRequest request)
    {
        var foto = await _service.CreateAsync(request);
        return Ok(foto);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> Update(int id, [FromBody] UpdateRegistroFotograficoRequest request)
    {
        var result = await _service.UpdateAsync(id, request);
        if (!result) return NotFound();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var result = await _service.DeleteAsync(id);
        if (!result) return NotFound();
        return NoContent();
    }
}
