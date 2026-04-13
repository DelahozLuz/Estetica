using Application.DTOs;
using Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Presentation.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AntecedentesMedicosController : ControllerBase
{
    private readonly IAntecedenteMedicoService _service;

    public AntecedentesMedicosController(IAntecedenteMedicoService service)
    {
        _service = service;
    }

    [HttpGet("paciente/{idPaciente}")]
    public async Task<ActionResult<AntecedenteMedicoDto>> GetByPaciente(int idPaciente)
    {
        var antecedente = await _service.GetByPacienteIdAsync(idPaciente);
        if (antecedente == null) return NotFound();
        return Ok(antecedente);
    }

    [HttpPost]
    public async Task<ActionResult<AntecedenteMedicoDto>> Create([FromBody] CreateAntecedenteMedicoRequest request)
    {
        var antecedente = await _service.CreateAsync(request);
        return Ok(antecedente);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> Update(int id, [FromBody] UpdateAntecedenteMedicoRequest request)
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
