using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace apiDotnet.Migrations;

/// <inheritdoc />
public partial class _20261212203719_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "ItemsInStockConglomerate",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                ItemTypeId = table.Column<int>(type: "integer", nullable: false),
                Name = table.Column<string>(type: "text", nullable: false),
                Description = table.Column<string>(type: "text", nullable: false),
                Amount = table.Column<int>(type: "integer", nullable: false),
                ExpirationDateLowest = table.Column<DateOnly>(type: "date", nullable: false),
                ExpirationDateHighest = table.Column<DateOnly>(type: "date", nullable: false),
                PurchaseDateLowest = table.Column<DateOnly>(type: "date", nullable: false),
                PurchaseDateHighest = table.Column<DateOnly>(type: "date", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ItemsInStockConglomerate", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "ItemsInStockIndividual",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                ItemTypeId = table.Column<int>(type: "integer", nullable: false),
                Name = table.Column<string>(type: "text", nullable: false),
                Description = table.Column<string>(type: "text", nullable: false),
                PurchaseDate = table.Column<DateOnly>(type: "date", nullable: false),
                ExpirationDate = table.Column<DateOnly>(type: "date", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ItemsInStockIndividual", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "KnownProducts",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false),
                Description = table.Column<string>(type: "text", nullable: false),
                ShelfLifeDays = table.Column<int>(type: "integer", nullable: false),
                AhId = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_KnownProducts", x => x.Id);
            });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "ItemsInStockConglomerate");

        migrationBuilder.DropTable(
            name: "ItemsInStockIndividual");

        migrationBuilder.DropTable(
            name: "KnownProducts");
    }
}
