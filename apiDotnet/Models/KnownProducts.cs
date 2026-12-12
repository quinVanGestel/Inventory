namespace apiDotnet.Models;

public class KnownProducts
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int ShelfLifeDays { get; set; }
    public int AhId { get; set; } = -1;
}
