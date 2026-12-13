namespace apiDotnet.Models;

public class ItemsInStockConglomerate
{
    public int Id { get; set; }
    public int ItemTypeId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int Amount { get; set; }
    public DateOnly ExpirationDateLowest { get; set; }
    public DateOnly ExpirationDateHighest { get; set; }
    public DateOnly PurchaseDateLowest { get; set; }
    public DateOnly PurchaseDateHighest { get; set; }
}
