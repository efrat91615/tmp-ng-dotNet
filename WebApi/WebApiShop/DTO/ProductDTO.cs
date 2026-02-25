namespace DTO
{
    public record ProductDTO
    (
        int ProductId = 0,
        int CategoryId = 0,
        string CategoryName = "",
        string ProductName = "",
        string? ProductDescreption = null,
        double Price = 0,
        string? ImgUrl = null
    );
}
