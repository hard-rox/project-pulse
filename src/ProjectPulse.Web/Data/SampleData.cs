namespace ProjectPulse.Web.Data;

// Priority scale shared by features and issues (MoSCoW: Must / Should / Could).
public enum Priority
{
    High,
    Medium,
    Low,
}

// Feature status is always DERIVED from completion % — never stored directly.
public enum FeatureStatus
{
    NotStarted,
    InProgress,
    Completed,
}

// Issue lifecycle: Created -> Accepted | Rejected.
public enum IssueStatus
{
    Created,
    Accepted,
    Rejected,
}

public record Project(string Name, string Client, string Tagline, string Lead, string Updated);

public record Feature(string Id, string Name, Priority Priority, IReadOnlyList<string> Tags, int Completion);

public record Issue(
    string Id,
    string Type,
    string Title,
    string SubmittedBy,
    string Role,
    Priority Priority,
    IssueStatus Status,
    string Date,
    string Summary,
    IReadOnlyList<string> Attachments,
    string? RejectionReason = null);

public record Document(
    string Title,
    string Type,
    string Category,
    string Size,
    string Updated,
    string Source,
    string Desc);

public record Reply(string Author, string Role, string Date, string Body);

public record Comment(
    string Author,
    string Role,
    string Date,
    string Body,
    bool System = false,
    IReadOnlyList<Reply>? Replies = null)
{
    public IReadOnlyList<Reply> Replies { get; init; } = Replies ?? [];
}

// Metadata for the five issue types (dot + badge styling), mirrors theme ISSUE_TYPES.
public record IssueTypeMeta(string Name, string Hint, string Dot, string Badge);

/// <summary>
/// Hard-coded sample data for the UI demo. No backend — this is the single
/// source of truth for every page. Mirrors <c>theme/assets/data.js</c>.
/// </summary>
public static class SampleData
{
    public static readonly Project Project = new(
        Name: "Project Pulse",
        Client: "Smart Utility Platform",
        Tagline: "Metering, billing & resident services modernization",
        Lead: "Delivery Team",
        Updated: "Jun 2026");

    public static readonly IReadOnlyList<Feature> Features =
    [
        new("F-001", "User Authentication & Authorization", Priority.High, ["V1"], 70),
        new("F-002", "Project Management", Priority.High, ["V1"], 100),
        new("F-003", "Meter Management", Priority.High, ["V1"], 70),
        new("F-004", "Unit/Flat Management", Priority.High, ["V1"], 100),
        new("F-005", "Facility Manager Account Management", Priority.High, ["V1"], 40),
        new("F-006", "Resident-Unit Linking", Priority.High, ["V2"], 0),
        new("F-007", "Analogue Meter Reading Entry", Priority.High, ["V1"], 85),
        new("F-008", "Digital Meter Data Integration", Priority.High, ["V1"], 35),
        new("F-009", "Consumption Calculation", Priority.High, ["V1"], 55),
        new("F-010", "Tariff Configuration", Priority.High, ["V1"], 85),
        new("F-011", "Automated Bill Generation", Priority.High, ["V1"], 70),
        new("F-012", "Bill Distribution", Priority.High, ["V1"], 0),
        new("F-013", "Bill Viewing (FM)", Priority.High, ["V1"], 80),
        new("F-014", "Bill Viewing (Resident)", Priority.High, ["V2"], 50),
        new("F-015", "Online Payment Processing", Priority.High, ["V1"], 35),
        new("F-016", "Payment Receipt Generation", Priority.High, ["V1"], 15),
        new("F-017", "Consumption Monitoring (FM)", Priority.High, ["V1"], 55),
        new("F-018", "Consumption Monitoring (Resident)", Priority.High, ["V2"], 30),
        new("F-019", "Payment Tracking", Priority.High, ["V1"], 45),
        new("F-020", "User Profile Management", Priority.High, ["V1"], 15),
        new("F-021", "Push Notifications", Priority.Medium, ["V1"], 0),
        new("F-022", "Email Notifications", Priority.Medium, ["V1"], 0),
        new("F-023", "SMS Notifications", Priority.Medium, ["V1"], 0),
        new("F-024", "Admin Dashboard Analytics", Priority.Medium, ["V1"], 35),
        new("F-025", "Billing History", Priority.Medium, ["V1"], 70),
        new("F-026", "Audit Logging", Priority.Medium, ["V1"], 30),
        new("F-027", "Partial Payment Support", Priority.Low, ["V1"], 0),
        new("F-028", "Overdue Management", Priority.Low, ["V1"], 0),
        new("F-029", "Bill Dispute Handling", Priority.Low, ["V1"], 60),
        new("F-030", "Product Catalog Management", Priority.High, ["V2"], 0),
        new("F-031", "Product Browsing", Priority.High, ["V2"], 0),
        new("F-032", "Shopping Cart", Priority.High, ["V2"], 0),
        new("F-033", "Order Placement", Priority.High, ["V2"], 0),
        new("F-034", "Order Payment Processing", Priority.High, ["V2"], 0),
        new("F-035", "Order Tracking", Priority.High, ["V2"], 0),
        new("F-036", "Inventory Management", Priority.Medium, ["V2"], 0),
        new("F-037", "Order Fulfillment Workflow", Priority.Medium, ["V2"], 0),
        new("F-038", "Delivery Address Management", Priority.Medium, ["V2"], 0),
        new("F-039", "Order History", Priority.Medium, ["V2"], 0),
        new("F-040", "Product Reviews & Ratings", Priority.Low, ["V2"], 0),
        new("F-041", "Promotional Discounts", Priority.Low, ["V2"], 0),
    ];

    public static readonly IReadOnlyList<Issue> Issues =
    [
        new("ISS-021", "Change Request", "Add tiered tariff slabs to billing", "Aisha Rahman", "Product Sponsor",
            Priority.High, IssueStatus.Created, "2026-06-22",
            "Residents on higher consumption should be charged via tiered slabs instead of a flat rate.", []),
        new("ISS-020", "Bug Report", "Bill PDF shows incorrect due date", "Priya Nair", "Finance",
            Priority.High, IssueStatus.Accepted, "2026-06-21",
            "Generated bill PDFs display a due date one day earlier than the billing cycle setting.", ["due-date-bug.png"]),
        new("ISS-019", "Change Request", "Resident self-service unit linking", "Tom Okafor", "Operations",
            Priority.High, IssueStatus.Accepted, "2026-06-18",
            "Allow residents to claim their unit from a QR code rather than FM manual entry.", []),
        new("ISS-018", "Task", "Export billing history to Excel", "Priya Nair", "Finance",
            Priority.Medium, IssueStatus.Accepted, "2026-06-15",
            "Finance needs monthly billing exports for reconciliation.", ["sample-export.xlsx"]),
        new("ISS-017", "Improvement", "Speed up the meter readings list", "Tom Okafor", "Operations",
            Priority.Medium, IssueStatus.Created, "2026-06-12",
            "The readings page is slow with large datasets; paginate or virtualize the list for snappier loading.", []),
        new("ISS-016", "Question / Investigation", "Why are some bills missing consumption?", "Marco Bianchi", "Stakeholder",
            Priority.Low, IssueStatus.Created, "2026-06-10",
            "A few residents report bills with no consumption value — need to investigate the root cause.", []),
        new("ISS-015", "Bug Report", "Meter readings page crashes on empty data", "Tom Okafor", "Operations",
            Priority.High, IssueStatus.Accepted, "2026-05-28",
            "Opening a project with no readings throws an error instead of showing an empty state.", ["error-log.txt", "crash.png"]),
        new("ISS-014", "Change Request", "SMS fallback for bill delivery", "Aisha Rahman", "Product Sponsor",
            Priority.Medium, IssueStatus.Rejected, "2026-06-02",
            "Request to send bills over SMS when email delivery is unavailable.", [],
            RejectionReason: "Deferred to V2 — SMS gateway costs are out of the current budget. Please re-raise during V2 planning."),
    ];

    public static readonly IReadOnlyList<Document> Documents =
    [
        new("Software Requirements Specification (SRS)", "PDF", "Requirements", "2.4 MB", "2026-06-20", "upload",
            "Full functional and non-functional requirements, FR-001 to FR-043."),
        new("Project Proposal", "PDF", "Business", "1.1 MB", "2026-04-02", "upload",
            "Original scope, objectives, budget and timeline for stakeholders."),
        new("Architecture Overview", "PDF", "Technical", "3.0 MB", "2026-06-05", "upload",
            "High-level system architecture and integration points (non-technical summary included)."),
        new("Project Roadmap & Milestones", "Link", "Planning", "—", "2026-06-25", "link",
            "Live milestone tracker with target dates for V1 and V2."),
        new("Branding & UI Style Guide", "Link", "Design", "—", "2026-05-18", "link",
            "Colors, typography and component patterns used across the product."),
        new("Release Notes — V1.3", "PDF", "Releases", "0.6 MB", "2026-06-28", "upload",
            "Summary of what shipped in the latest release, in plain language."),
    ];

    // Comments keyed by a feature OR issue id. Replies are one level deep (max 2 layers).
    public static readonly IReadOnlyDictionary<string, IReadOnlyList<Comment>> Comments =
        new Dictionary<string, IReadOnlyList<Comment>>
        {
            ["F-001"] =
            [
                new("Aisha Rahman", "Product Sponsor", "2026-06-21",
                    "Great to see SSO live. When will residents get role-scoped access on mobile?",
                    Replies:
                    [
                        new("Delivery Team", "Team", "2026-06-22",
                            "Mobile role hardening is in the current sprint — expected next release."),
                    ]),
            ],
            ["ISS-021"] =
            [
                new("Tom Okafor", "Operations", "2026-06-23",
                    "Strong +1 — several residents have asked for fairer pricing on high usage.",
                    Replies:
                    [
                        new("Delivery Team", "Team", "2026-06-24",
                            "Noted. We'll scope tiered slabs alongside the tariff engine work."),
                    ]),
            ],
            ["ISS-014"] =
            [
                new("Delivery Team", "Team", "2026-06-02",
                    "Rejected: Deferred to V2 — SMS gateway costs are out of the current budget. Please re-raise during V2 planning.",
                    System: true),
            ],
        };
}
