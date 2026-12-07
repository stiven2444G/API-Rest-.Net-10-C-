using System.Text.Json.Serialization;
using JobsApi.Data;
using JobsApi.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Registrar la conexión a la base de datos.
builder.Services.AddSingleton<Database>();

// Registrar el repositorio.
builder.Services.AddScoped<JobRepository>();

// Configurar los controladores.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.NumberHandling =
            JsonNumberHandling.AllowReadingFromString;
    });

var app = builder.Build();

// Habilitar las rutas de los controladores.
app.MapControllers();

app.Run();