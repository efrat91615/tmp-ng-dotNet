using Microsoft.AspNetCore.Mvc;
using Services;

namespace WebApiShop.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController(IDashboardService dashboardService) : ControllerBase
{
    [HttpPost("generate")]
    public async Task<IActionResult> Generate([FromForm] string? schema, [FromForm] string? selectedProducts, [FromForm] IFormFile? schemaFile)
    {
        try
        {
            Console.WriteLine("=== Dashboard Generate Request ===");
            Console.WriteLine($"Schema: {schema?.Substring(0, Math.Min(100, schema?.Length ?? 0))}");
            Console.WriteLine($"Products: {selectedProducts?.Substring(0, Math.Min(100, selectedProducts?.Length ?? 0))}");
            Console.WriteLine($"File: {schemaFile?.FileName}");

            string htmlResult;

            if (schemaFile != null && schemaFile.Length > 0)
            {
                using var stream = schemaFile.OpenReadStream();
                htmlResult = await dashboardService.GenerateDashboardFromFileAsync(stream, selectedProducts);
            }
            else if (!string.IsNullOrWhiteSpace(schema))
            {
                htmlResult = await dashboardService.GenerateDashboardFromSchemaAsync(schema, selectedProducts);
            }
            else
            {
                return BadRequest("Please provide either schema text or a schema file.");
            }

            Console.WriteLine("Dashboard generated successfully");
            return Ok(new { html = htmlResult });
        }
        catch (Exception ex)
        {
            Console.WriteLine($"ERROR: {ex.Message}");
            Console.WriteLine($"Stack: {ex.StackTrace}");
            return StatusCode(500, new { error = ex.Message, details = ex.ToString() });
        }
    }
}
