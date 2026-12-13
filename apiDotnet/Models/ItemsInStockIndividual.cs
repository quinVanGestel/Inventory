namespace apiDotnet.Models;

public class ItemsInStockIndividual
{
    public int Id { get; set; }
    public int ItemTypeId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateOnly PurchaseDate { get; set; }
    public DateOnly ExpirationDate { get; set; }
}
