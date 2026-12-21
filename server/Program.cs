using Microsoft.EntityFrameworkCore;
using OpsDesk.Api.Data;
using OpsDesk.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddScoped<IIncidentService, IncidentService>();

builder.Services.AddScoped<IDirectoryService, DirectoryService>();

var connectionString =
    builder.Configuration.GetConnectionString("OpsDesk")
    ?? throw new InvalidOperationException(
        "OpsDesk connection string is missing."
    );

builder.Services.AddDbContext<OpsDeskDbContext>(options =>
    options.UseSqlite(connectionString)
);

var app = builder.Build();

if (app.Configuration.GetValue<bool>("seed-demo"))
{
    if (!app.Environment.IsDevelopment())
    {
        throw new InvalidOperationException(
            "Demo seeding is only available in development."
        );
    }

    await using var scope = app.Services.CreateAsyncScope();

    var context = scope.ServiceProvider
        .GetRequiredService<OpsDeskDbContext>();

    await DemoReferenceSeeder.SeedAsync(context);

    var count = await DemoIncidentSeeder.SeedAsync(context);

    Console.WriteLine($"Seeded {count} demo incidents.");

    return;
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
