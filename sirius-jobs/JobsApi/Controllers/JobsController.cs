using Microsoft.AspNetCore.Mvc;
using JobsApi.Models;
using JobsApi.Repositories;

namespace JobsApi.Controllers;

[ApiController]
[Route("api/jobs")]
public class JobsController(JobRepository repository) : ControllerBase
{
    // CONSULTAR TODOS LOS EMPLEOS
    [HttpGet]
    public async Task<IActionResult> GetAll(
        [FromQuery(Name = "_page")] int page = 1,
        [FromQuery(Name = "_per_page")] int perPage = 10)
    {
        if (page < 1 || perPage < 1 || perPage > 100)
        {
            return BadRequest("Paginación inválida.");
        }

        var jobs = await repository.GetAllAsync(page, perPage);

        return Ok(new { data = jobs });
    }

    // CONSULTAR UN EMPLEO POR ID
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var job = await repository.GetByIdAsync(id);

        if (job is null)
        {
            return NotFound();
        }

        return Ok(job);
    }

     // CREAR UN EMPLEO
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Job job)
    {
        var created = await repository.CreateAsync(job);

        return CreatedAtAction(
            nameof(GetById),
            new { id = created.Id },
            created
        );
    }

    // ACTUALIZAR UN EMPLEO
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(
        int id,
        [FromBody] Job job)
    {
        var updated = await repository.UpdateAsync(id, job);

        if (!updated)
        {
            return NotFound();
        }

        return Ok(job);
    }

    // ELIMINAR UN EMPLEO
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await repository.DeleteAsync(id);

        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}