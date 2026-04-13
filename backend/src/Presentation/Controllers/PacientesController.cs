using Application.DTOs;
using Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Presentation.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class PacientesController : ControllerBase
{
    private readonly IPacienteService _pacienteService;

    public PacientesController(IPacienteService pacienteService)
    {
        _pacienteService = pacienteService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<PacienteDto>>> GetAll()
    {
        var pacientes = await _pacienteService.GetAllPacientesAsync();
        return Ok(pacientes);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PacienteDto>> GetById(int id)
    {
        var paciente = await _pacienteService.GetPacienteByIdAsync(id);
        if (paciente == null) return NotFound();
        return Ok(paciente);
    }

    [HttpGet("documento/{documentoNumero}")]
    public async Task<ActionResult<PacienteDto>> GetByDocumento(string documentoNumero)
    {
        var paciente = await _pacienteService.GetPacienteByDocumentoNumeroAsync(documentoNumero);
        if (paciente == null) return NotFound();
        return Ok(paciente);
    }

    [HttpGet("expediente/{codigoExpediente}")]
    public async Task<ActionResult<PacienteDto>> GetByExpediente(string codigoExpediente)
    {
        var paciente = await _pacienteService.GetPacienteByCodigoExpedienteAsync(codigoExpediente);
        if (paciente == null) return NotFound();
        return Ok(paciente);
    }

    [HttpPost]
    public async Task<ActionResult<PacienteDto>> Create([FromBody] CreatePacienteRequest request)
    {
        var paciente = await _pacienteService.CreatePacienteAsync(request);
        return CreatedAtAction(nameof(GetById), new { id = paciente.Id }, paciente);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> Update(int id, [FromBody] UpdatePacienteRequest request)
    {
        var result = await _pacienteService.UpdatePacienteAsync(id, request);
        if (!result) return NotFound();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var result = await _pacienteService.DeletePacienteAsync(id);
        if (!result) return NotFound();
        return NoContent();
    }
}
