using apiDotnet.Models;
using Microsoft.EntityFrameworkCore;

namespace apiDotnet.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<ItemsInStockIndividual> ItemsInStockIndividual => Set<ItemsInStockIndividual>();
    public DbSet<ItemsInStockConglomerate> ItemsInStockConglomerate => Set<ItemsInStockConglomerate>();
    public DbSet<KnownProducts> KnownProducts => Set<KnownProducts>();
}
