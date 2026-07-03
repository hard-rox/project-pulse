namespace ProjectPulse.Web.Layout;

public record NavItem(string Key, string Label, string Href);

public static class NavData
{
    public static readonly IReadOnlyList<NavItem> Items =
    [
        new("summary", "Summary", "/"),
        new("features", "Features", "/features"),
        new("issues", "Issues", "/issues"),
        new("documents", "Documents", "/documents"),
    ];

    public static bool IsActive(string href, string relativePath)
    {
        relativePath = relativePath.Trim('/');
        if (href == "/")
        {
            return relativePath.Length == 0;
        }

        var segment = href.Trim('/');
        return relativePath.Equals(segment, StringComparison.OrdinalIgnoreCase)
            || relativePath.StartsWith(segment + "/", StringComparison.OrdinalIgnoreCase);
    }
}
