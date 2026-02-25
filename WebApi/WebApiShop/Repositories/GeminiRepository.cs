using Microsoft.Extensions.Options;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using DTO;

namespace Repositories;

public interface IGeminiRepository
{
    Task<string> GenerateDashboardAsync(string prompt);
}

public class GeminiRepository(HttpClient httpClient, IOptions<GeminiSettings> settings) : IGeminiRepository
{
    private readonly GeminiSettings _settings = settings.Value;

    public async Task<string> GenerateDashboardAsync(string prompt)
    {
        var request = new GeminiRequest
        {
            Contents = new List<Content>
            {
                new Content
                {
                    Parts = new List<Part>
                    {
                        new Part { Text = prompt }
                    }
                }
            }
        };

        var options = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
        var json = JsonSerializer.Serialize(request, options);
        var content = new StringContent(json, Encoding.UTF8, "application/json");

        var url = $"{_settings.BaseUrl}?key={_settings.ApiKey}";
        Console.WriteLine($"\n--- GEMINI URL: {url} ---\n");
        var response = await httpClient.PostAsync(url, content);
        response.EnsureSuccessStatusCode();

        var responseJson = await response.Content.ReadAsStringAsync();
        var geminiResponse = JsonSerializer.Deserialize<GeminiResponse>(responseJson, options);

        var htmlCode = geminiResponse?.Candidates?.FirstOrDefault()?.Content?.Parts?.FirstOrDefault()?.Text ?? string.Empty;
        
        return CleanMarkdown(htmlCode);
    }

    private static string CleanMarkdown(string text)
    {
        text = Regex.Replace(text, @"```html\s*", string.Empty);
        text = Regex.Replace(text, @"```\s*$", string.Empty);
        return text.Trim();
    }
}
