using DTO;

namespace Services
{
    public interface IProductService
    {
        Task<IEnumerable<ProductDTO>> GetAsync();
        Task<ProductDTO?> GetByIdAsync(int id);
        Task<ProductDTO> AddAsync(ProductDTO product);
        Task UpdateAsync(int id, ProductDTO product);
        Task DeleteAsync(int id);
    }
}
