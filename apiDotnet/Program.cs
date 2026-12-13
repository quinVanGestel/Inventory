using apiDotnet.Data;
using apiDotnet.Models;
using Microsoft.EntityFrameworkCore;
DotNetEnv.Env.Load("../.env");

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("Database")));

WebApplication app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.MapGet("/", async (AppDbContext db) =>
    await db.ItemsInStockIndividual
        .AsNoTracking()
        .ToListAsync());

app.MapGet("/{id:int}", async (int id, AppDbContext db) =>
{
    ItemInStockIndividual? item = await db.ItemsInStockIndividual
        .AsNoTracking()
        .FirstOrDefaultAsync(item => item.Id == id);

    return item is null ? Results.NotFound() : Results.Ok(item);
});

app.MapPost("/", CreateIndividualItem);

app.Run();

static async Task<IResult> CreateIndividualItem(
    CreateIndividualItemRequest request,
    AppDbContext db)
{
    if (request.ItemTypeId <= 0 ||
        string.IsNullOrWhiteSpace(request.Name) ||
        string.IsNullOrWhiteSpace(request.Description) ||
        request.PurchaseDate == default ||
        request.ExpirationDate == default)
    {
        return Results.BadRequest(new
        {
            error = "AI: Provide a valid ItemTypeId, name, description, purchase date, and expiration date."
        });
    }

    ItemInStockIndividual item = new()
    {
        ItemTypeId = request.ItemTypeId,
        Name = request.Name.Trim(),
        Description = request.Description.Trim(),
        PurchaseDate = request.PurchaseDate,
        ExpirationDate = request.ExpirationDate
    };

    db.ItemsInStockIndividual.Add(item);
    await db.SaveChangesAsync();

    return Results.Created($"/{item.Id}", item);
}

public sealed record CreateIndividualItemRequest(
    int ItemTypeId,
    string Name,
    string Description,
    DateOnly PurchaseDate,
    DateOnly ExpirationDate);
