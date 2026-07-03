namespace ProjectPulse.Web.Data;

/// <summary>
/// Centralized Tailwind class strings + small derivations, ported verbatim from
/// <c>theme/assets/app.js</c>. Keeping them here avoids copy-pasting class soup
/// across Razor markup.
/// </summary>
public static class StyleTokens
{
    // 0 -> Not Started, 1..99 -> In Progress, 100 -> Completed.
    public static FeatureStatus DeriveFeatureStatus(int pct) => pct switch
    {
        <= 0 => FeatureStatus.NotStarted,
        >= 100 => FeatureStatus.Completed,
        _ => FeatureStatus.InProgress,
    };

    public static string Label(FeatureStatus status) => status switch
    {
        FeatureStatus.NotStarted => "Not Started",
        FeatureStatus.InProgress => "In Progress",
        FeatureStatus.Completed => "Completed",
        _ => "",
    };

    public static string Label(Priority priority) => priority.ToString();

    public static string Label(IssueStatus status) => status.ToString();

    // Bar fill color by completion %.
    public static string ProgressColor(int pct) => pct switch
    {
        >= 80 => "bg-emerald-500",
        >= 50 => "bg-sky-500",
        >= 25 => "bg-amber-500",
        _ => "bg-rose-500",
    };

    public static string PriorityClasses(Priority priority) => priority switch
    {
        Priority.High => "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
        Priority.Medium => "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
        Priority.Low => "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",
        _ => "",
    };

    // Ring-style status pill (features).
    public static string StatusClasses(FeatureStatus status) => status switch
    {
        FeatureStatus.NotStarted =>
            "bg-neutral-100 text-neutral-500 ring-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:ring-neutral-700",
        FeatureStatus.InProgress =>
            "bg-sky-50 text-sky-600 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-400 dark:ring-sky-500/20",
        FeatureStatus.Completed =>
            "bg-emerald-50 text-emerald-600 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20",
        _ => "",
    };

    public static string IssueStatusClasses(IssueStatus status) => status switch
    {
        IssueStatus.Created => "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
        IssueStatus.Accepted => "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
        IssueStatus.Rejected => "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
        _ => "",
    };

    public static readonly IReadOnlyList<IssueTypeMeta> IssueTypes =
    [
        new("Bug Report", "Something is broken or not working as expected.",
            "bg-rose-500", "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"),
        new("Change Request", "An enhancement or change to existing behaviour.",
            "bg-indigo-500", "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"),
        new("Task", "A piece of work that needs doing.",
            "bg-sky-500", "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"),
        new("Improvement", "Optimize or refine an existing feature.",
            "bg-emerald-500", "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"),
        new("Question / Investigation", "A question or something to look into.",
            "bg-amber-500", "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"),
    ];

    public static IssueTypeMeta TypeMeta(string name) =>
        IssueTypes.FirstOrDefault(t => t.Name == name) ?? IssueTypes[1];
}
