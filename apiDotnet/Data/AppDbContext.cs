using apiDotnet.Models;
using Microsoft.EntityFrameworkCore;

namespace apiDotnet.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<ItemInStockIndividual> ItemsInStockIndividual => Set<ItemInStockIndividual>();
    public DbSet<ItemInStockConglomerate> ItemsInStockConglomerate => Set<ItemInStockConglomerate>();
    public DbSet<KnownProducts> KnownProducts => Set<KnownProducts>();
}
