using JobsApi.Models;
using Microsoft.AspNetCore.Mvc;

namespace JobsApi.Controllers;

[ApiController]
[Route("api/jobs")]
public class JobsController : ControllerBase
{
    private static readonly List<Job> Jobs =
    [
        new Job
        {
            Id = 1,
            Title = "Desarrollador Full Stack",
            Type = "Full-Time",
            Description = "Desarrollo de aplicaciones web con React y C#.",
            Location = "Bogotá, Colombia",
            Salary = "$4.500.000 COP",
            Company = new Company
            {
                Name = "SiriusCode",
                ContactEmail = "empleos@siriuscode.example"
            }
        },
        new Job
        {
            Id = 2,
            Title = "Diseñador UI/UX",
            Type = "Remote",
            Description = "Diseño de interfaces y experiencias digitales.",
            Location = "Medellín, Colombia",
            Salary = "$3.200.000 COP",
            Company = new Company
            {
                Name = "Nova Design",
                ContactEmail = "empleos@novadesign.example"
            }
        },
        new Job
        {
            Id = 3,
            Title = "Administrador de bases de datos",
            Type = "Full-Time",
            Description = "Administración de bases de datos SQL.",
            Location = "Ibagué, Colombia",
            Salary = "$4.000.000 COP",
            Company = new Company
            {
                Name = "Sirius Data",
                ContactEmail = "empleos@siriusdata.example"
            }
        }
    ];

    private static int _nextId = 4;

    [HttpGet]
    public IActionResult GetAll(
        [FromQuery(Name = "_page")] int page = 1,
        [FromQuery(Name = "_per_page")] int perPage = 10)
    {
        var pageJobs = Jobs.Skip((page - 1) * perPage).Take(perPage);

        return Ok(new { data = pageJobs });
    }

    [HttpGet("{id:int}")]
    public IActionResult GetById(int id)
    {
        var job = Jobs.Find(j => j.Id == id);

        return job is null ? NotFound() : Ok(job);
    }

    [HttpPost]
    public IActionResult Create(Job job)
    {
        job.Id = _nextId++;
        Jobs.Add(job);

        return CreatedAtAction(nameof(GetById), new { id = job.Id }, job);
    }

    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Job job)
    {
        var index = Jobs.FindIndex(j => j.Id == id);

        if (index == -1) return NotFound();

        job.Id = id;
        Jobs[index] = job;

        return Ok(job);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var removed = Jobs.RemoveAll(j => j.Id == id);

        return removed > 0 ? NoContent() : NotFound();
    }
}