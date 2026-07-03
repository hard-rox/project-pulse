/*
 * Project Pulse — sample data for the static showcase.
 * No backend: everything here is mock data rendered client-side.
 */

const PROJECT = {
  name: "Project Pulse",
  client: "Smart Utility Platform",
  tagline: "Metering, billing & resident services modernization",
  lead: "Delivery Team",
  updated: "Jun 2026",
};

const FEATURES = [
  { id: "F-001", name: "User Authentication & Authorization", priority: "High", tags: ["V1"], completion: 70 },
  { id: "F-002", name: "Project Management", priority: "High", tags: ["V1"], completion: 100 },
  { id: "F-003", name: "Meter Management", priority: "High", tags: ["V1"], completion: 70 },
  { id: "F-004", name: "Unit/Flat Management", priority: "High", tags: ["V1"], completion: 100 },
  { id: "F-005", name: "Facility Manager Account Management", priority: "High", tags: ["V1"], completion: 40 },
  { id: "F-006", name: "Resident-Unit Linking", priority: "High", tags: ["V2"], completion: 0 },
  { id: "F-007", name: "Analogue Meter Reading Entry", priority: "High", tags: ["V1"], completion: 85 },
  { id: "F-008", name: "Digital Meter Data Integration", priority: "High", tags: ["V1"], completion: 35 },
  { id: "F-009", name: "Consumption Calculation", priority: "High", tags: ["V1"], completion: 55 },
  { id: "F-010", name: "Tariff Configuration", priority: "High", tags: ["V1"], completion: 85 },
  { id: "F-011", name: "Automated Bill Generation", priority: "High", tags: ["V1"], completion: 70 },
  { id: "F-012", name: "Bill Distribution", priority: "High", tags: ["V1"], completion: 0 },
  { id: "F-013", name: "Bill Viewing (FM)", priority: "High", tags: ["V1"], completion: 80 },
  { id: "F-014", name: "Bill Viewing (Resident)", priority: "High", tags: ["V2"], completion: 50 },
  { id: "F-015", name: "Online Payment Processing", priority: "High", tags: ["V1"], completion: 35 },
  { id: "F-016", name: "Payment Receipt Generation", priority: "High", tags: ["V1"], completion: 15 },
  { id: "F-017", name: "Consumption Monitoring (FM)", priority: "High", tags: ["V1"], completion: 55 },
  { id: "F-018", name: "Consumption Monitoring (Resident)", priority: "High", tags: ["V2"], completion: 30 },
  { id: "F-019", name: "Payment Tracking", priority: "High", tags: ["V1"], completion: 45 },
  { id: "F-020", name: "User Profile Management", priority: "High", tags: ["V1"], completion: 15 },
  { id: "F-021", name: "Push Notifications", priority: "Medium", tags: ["V1"], completion: 0 },
  { id: "F-022", name: "Email Notifications", priority: "Medium", tags: ["V1"], completion: 0 },
  { id: "F-023", name: "SMS Notifications", priority: "Medium", tags: ["V1"], completion: 0 },
  { id: "F-024", name: "Admin Dashboard Analytics", priority: "Medium", tags: ["V1"], completion: 35 },
  { id: "F-025", name: "Billing History", priority: "Medium", tags: ["V1"], completion: 70 },
  { id: "F-026", name: "Audit Logging", priority: "Medium", tags: ["V1"], completion: 30 },
  { id: "F-027", name: "Partial Payment Support", priority: "Low", tags: ["V1"], completion: 0 },
  { id: "F-028", name: "Overdue Management", priority: "Low", tags: ["V1"], completion: 0 },
  { id: "F-029", name: "Bill Dispute Handling", priority: "Low", tags: ["V1"], completion: 60 },
  { id: "F-030", name: "Product Catalog Management", priority: "High", tags: ["V2"], completion: 0 },
  { id: "F-031", name: "Product Browsing", priority: "High", tags: ["V2"], completion: 0 },
  { id: "F-032", name: "Shopping Cart", priority: "High", tags: ["V2"], completion: 0 },
  { id: "F-033", name: "Order Placement", priority: "High", tags: ["V2"], completion: 0 },
  { id: "F-034", name: "Order Payment Processing", priority: "High", tags: ["V2"], completion: 0 },
  { id: "F-035", name: "Order Tracking", priority: "High", tags: ["V2"], completion: 0 },
  { id: "F-036", name: "Inventory Management", priority: "Medium", tags: ["V2"], completion: 0 },
  { id: "F-037", name: "Order Fulfillment Workflow", priority: "Medium", tags: ["V2"], completion: 0 },
  { id: "F-038", name: "Delivery Address Management", priority: "Medium", tags: ["V2"], completion: 0 },
  { id: "F-039", name: "Order History", priority: "Medium", tags: ["V2"], completion: 0 },
  { id: "F-040", name: "Product Reviews & Ratings", priority: "Low", tags: ["V2"], completion: 0 },
  { id: "F-041", name: "Promotional Discounts", priority: "Low", tags: ["V2"], completion: 0 },
];

const ISSUES = [
  { id: "ISS-021", type: "Change Request", title: "Add tiered tariff slabs to billing", submittedBy: "Aisha Rahman", role: "Product Sponsor", priority: "High", status: "Created", date: "2026-06-22", summary: "Residents on higher consumption should be charged via tiered slabs instead of a flat rate.", attachments: [] },
  { id: "ISS-020", type: "Bug Report", title: "Bill PDF shows incorrect due date", submittedBy: "Priya Nair", role: "Finance", priority: "High", status: "Accepted", date: "2026-06-21", summary: "Generated bill PDFs display a due date one day earlier than the billing cycle setting.", attachments: ["due-date-bug.png"] },
  { id: "ISS-019", type: "Change Request", title: "Resident self-service unit linking", submittedBy: "Tom Okafor", role: "Operations", priority: "High", status: "Accepted", date: "2026-06-18", summary: "Allow residents to claim their unit from a QR code rather than FM manual entry.", attachments: [] },
  { id: "ISS-018", type: "Task", title: "Export billing history to Excel", submittedBy: "Priya Nair", role: "Finance", priority: "Medium", status: "Accepted", date: "2026-06-15", summary: "Finance needs monthly billing exports for reconciliation.", attachments: ["sample-export.xlsx"] },
  { id: "ISS-017", type: "Improvement", title: "Speed up the meter readings list", submittedBy: "Tom Okafor", role: "Operations", priority: "Medium", status: "Created", date: "2026-06-12", summary: "The readings page is slow with large datasets; paginate or virtualize the list for snappier loading.", attachments: [] },
  { id: "ISS-016", type: "Question / Investigation", title: "Why are some bills missing consumption?", submittedBy: "Marco Bianchi", role: "Stakeholder", priority: "Low", status: "Created", date: "2026-06-10", summary: "A few residents report bills with no consumption value — need to investigate the root cause.", attachments: [] },
  { id: "ISS-015", type: "Bug Report", title: "Meter readings page crashes on empty data", submittedBy: "Tom Okafor", role: "Operations", priority: "High", status: "Accepted", date: "2026-05-28", summary: "Opening a project with no readings throws an error instead of showing an empty state.", attachments: ["error-log.txt", "crash.png"] },
  { id: "ISS-014", type: "Change Request", title: "SMS fallback for bill delivery", submittedBy: "Aisha Rahman", role: "Product Sponsor", priority: "Medium", status: "Rejected", date: "2026-06-02", summary: "Request to send bills over SMS when email delivery is unavailable.", rejectionReason: "Deferred to V2 — SMS gateway costs are out of the current budget. Please re-raise during V2 planning.", attachments: [] },
];

const DOCUMENTS = [
  { title: "Software Requirements Specification (SRS)", type: "PDF", category: "Requirements", size: "2.4 MB", updated: "2026-06-20", source: "upload", desc: "Full functional and non-functional requirements, FR-001 to FR-043." },
  { title: "Project Proposal", type: "PDF", category: "Business", size: "1.1 MB", updated: "2026-04-02", source: "upload", desc: "Original scope, objectives, budget and timeline for stakeholders." },
  { title: "Architecture Overview", type: "PDF", category: "Technical", size: "3.0 MB", updated: "2026-06-05", source: "upload", desc: "High-level system architecture and integration points (non-technical summary included)." },
  { title: "Project Roadmap & Milestones", type: "Link", category: "Planning", size: "—", updated: "2026-06-25", source: "link", desc: "Live milestone tracker with target dates for V1 and V2." },
  { title: "Branding & UI Style Guide", type: "Link", category: "Design", size: "—", updated: "2026-05-18", source: "link", desc: "Colors, typography and component patterns used across the product." },
  { title: "Release Notes — V1.3", type: "PDF", category: "Releases", size: "0.6 MB", updated: "2026-06-28", source: "upload", desc: "Summary of what shipped in the latest release, in plain language." },
];

// Comments are keyed by a feature OR an issue id.
// Each comment may have a `replies` array (one level deep only — max 2 layers).
// `system: true` marks an automated note, e.g. an issue rejection reason.
const COMMENTS = {
  "F-001": [
    {
      author: "Aisha Rahman", role: "Product Sponsor", date: "2026-06-21",
      body: "Great to see SSO live. When will residents get role-scoped access on mobile?",
      replies: [
        { author: "Delivery Team", role: "Team", date: "2026-06-22", body: "Mobile role hardening is in the current sprint — expected next release." },
      ],
    },
  ],
  "ISS-021": [
    {
      author: "Tom Okafor", role: "Operations", date: "2026-06-23",
      body: "Strong +1 — several residents have asked for fairer pricing on high usage.",
      replies: [
        { author: "Delivery Team", role: "Team", date: "2026-06-24", body: "Noted. We'll scope tiered slabs alongside the tariff engine work." },
      ],
    },
  ],
  "ISS-014": [
    {
      author: "Delivery Team", role: "Team", date: "2026-06-02", system: true,
      body: "Rejected: Deferred to V2 — SMS gateway costs are out of the current budget. Please re-raise during V2 planning.",
      replies: [],
    },
  ],
};
