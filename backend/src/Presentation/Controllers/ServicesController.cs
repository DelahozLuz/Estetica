using Application.DTOs;
using Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Presentation.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ServicesController : ControllerBase
{
    private readonly IServiceService _serviceService;

    public ServicesController(IServiceService serviceService)
    {
        _serviceService = serviceService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ServiceDto>>> GetAll()
    {
        var services = await _serviceService.GetAllServicesAsync();
        return Ok(services);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ServiceDto>> GetById(ulong id)
    {
        var service = await _serviceService.GetServiceByIdAsync(id);
        if (service == null) return NotFound();
        return Ok(service);
    }

    [HttpGet("business/{businessId}")]
    public async Task<ActionResult<IEnumerable<ServiceDto>>> GetByBusinessId(ulong businessId)
    {
        var services = await _serviceService.GetServicesByBusinessIdAsync(businessId);
        return Ok(services);
    }

    [HttpPost]
    public async Task<ActionResult<ServiceDto>> Create([FromBody] CreateServiceRequest request)
    {
        var service = await _serviceService.CreateServiceAsync(request);
        return CreatedAtAction(nameof(GetById), new { id = service.Id }, service);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> Update(ulong id, [FromBody] UpdateServiceRequest request)
    {
        var result = await _serviceService.UpdateServiceAsync(id, request);
        if (!result) return NotFound();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(ulong id)
    {
        var result = await _serviceService.DeleteServiceAsync(id);
        if (!result) return NotFound();
        return NoContent();
    }
}