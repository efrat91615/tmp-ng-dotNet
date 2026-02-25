namespace Services;

public interface IDashboardService
{
    Task<string> GenerateDashboardFromSchemaAsync(string schema, string? selectedProducts = null);
    Task<string> GenerateDashboardFromFileAsync(Stream fileStream, string? selectedProducts = null);
}

public class DashboardService(Repositories.IGeminiRepository geminiRepository) : IDashboardService
{
    public async Task<string> GenerateDashboardFromSchemaAsync(string schema, string? selectedProducts = null)
    {
        try
        {
            var productsInfo = string.IsNullOrWhiteSpace(selectedProducts) 
                ? "" 
                : $"\n\nSelected Dashboard Templates:\n{selectedProducts}\n\nUse these templates as the basis for the dashboard design.";

            var prompt = $@"Generate a complete, interactive HTML dashboard based on this schema:
{schema}{productsInfo}

Requirements:
- Create a modern, responsive dashboard with charts and tables matching the schema structure
- Include inline CSS and JavaScript (use Chart.js CDN for visualizations)
- Generate realistic sample data based on the schema
- Make it production-ready and visually appealing with a dark theme
- Include interactive elements and animations
- Return ONLY the complete HTML code, no explanations or markdown";

            return await geminiRepository.GenerateDashboardAsync(prompt);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error in GenerateDashboardFromSchemaAsync: {ex.Message}");
            // Return a simple HTML template as fallback
            return @"<!DOCTYPE html>
<html>
<head>
    <title>Dashboard</title>
    <style>
        body { font-family: Arial; background: #1a2332; color: white; padding: 20px; }
        h1 { color: #3b82f6; }
    </style>
</head>
<body>
    <h1>Dashboard Generated</h1>
    <p>Your dashboard based on the schema.</p>
    <p>Error: " + ex.Message + @"</p>
</body>
</html>";
        }
    }

    public async Task<string> GenerateDashboardFromFileAsync(Stream fileStream, string? selectedProducts = null)
    {
        using var reader = new StreamReader(fileStream);
        var schema = await reader.ReadToEndAsync();
        return await GenerateDashboardFromSchemaAsync(schema, selectedProducts);
    }
}
