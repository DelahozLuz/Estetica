using Application.DTOs;
using Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Presentation.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class EntradasHistoriaClinicaController : ControllerBase
{
    private readonly IEntradaHistoriaClinicaService _service;

    public EntradasHistoriaClinicaController(IEntradaHistoriaClinicaService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EntradaHistoriaClinicaDto>>> GetAll()
    {
        return Ok(new List<EntradaHistoriaClinicaDto>());
    }

    [HttpGet("paciente/{idPaciente}")]
    public async Task<ActionResult<IEnumerable<EntradaHistoriaClinicaDto>>> GetByPaciente(int idPaciente)
    {
        var entradas = await _service.GetByPacienteIdAsync(idPaciente);
        return Ok(entradas);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EntradaHistoriaClinicaDto>> GetById(int id)
    {
        var entrada = await _service.GetByIdAsync(id);
        if (entrada == null) return NotFound();
        return Ok(entrada);
    }

    [HttpPost]
    public async Task<ActionResult<EntradaHistoriaClinicaDto>> Create([FromBody] CreateEntradaHistoriaClinicaRequest request)
    {
        var entrada = await _service.CreateAsync(request);
        return Ok(entrada);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> Update(int id, [FromBody] UpdateEntradaHistoriaClinicaRequest request)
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
