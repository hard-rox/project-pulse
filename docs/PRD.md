# Project Pulse — Product Requirements Document (PRD)

**Status:** Draft · **Last updated:** 2026-06-30 · **Owner:** Delivery Team

---

## 1. Overview

Project Pulse is a lightweight project-tracking app that keeps **non-technical stakeholders** aligned on delivery progress — without exposing them to scrum boards, git history, or agile jargon. It shows a simplified roadmap, an executive summary, a document hub, an issue intake, and lightweight feedback/commenting.

The system can manage **one or more projects**. Each external user reaches a project through a **magic link** (no passwords). A single **admin** (configured via environment variables) owns project and access management.

### Goals
- Give stakeholders a clear, at-a-glance picture of progress.
- Provide a simple channel to raise issues and give feedback.
- Centralize key documents (SRS, proposal, etc.).
- Keep the experience clean, mobile-first, and friendly.

### Non-goals
- Full agile/scrum/kanban tooling, sprint planning, or time tracking.
- Exposing commits, branches, CI, or other engineering internals.

---

## 2. Users & roles

| Role | Access method | Scope | Can do |
|---|---|---|---|
| **Admin** | Username + password from appsettings in dev and environment (uptime-kuma style) in docker | All projects | Everything, including **project management** and **magic-link management**. |
| **Contributor** | Magic link | One or more assigned projects | Everything an admin can **except project management and magic-link management** — i.e. manage features, triage/manage issues, manage documents, and comment. |
| **Stakeholder** | Magic link | One or more assigned projects | View progress, summary, and documents; submit issues; comment and give feedback. Read-mostly. |

Notes:
- Magic links are **long-lived**, **name-specific**, and **project-scoped** (a link may grant access to **one or more** projects). Created and revoked **only by the admin**.
- A magic link carries a **role** (Contributor or Stakeholder) and the stakeholder's **name**, which is used to attribute issues and comments.

---

## 3. Priority matrix

A single priority scale is used across features and issues:

| Priority | Meaning (MoSCoW equivalent) |
|---|---|
| **High** | Must |
| **Medium** | Should |
| **Low** | Could |

---

## 4. Features

### F1 — Feature Progress Dashboard (Simplified Roadmap)
A list of features showing how far along each one is.

- Each feature has: **name**, **completion %**, **priority** (High/Medium/Low), and **tags**.
- **Status is derived from completion %** (not entered manually):
  - `0%` → **Not Started**
  - `1–99%` → **In Progress**
  - `100%` → **Completed**
- No "Module", no "What's left", no manually-entered status.
- Supports search and filtering by status, priority, and tag.
- Admin/Contributor can create features manually or via CSV/paste bulk import.

### F2 — Project Summary (Executive View)
A computed, plain-language roll-up for leadership.

- Overall completion (average across features) with a headline ring.
- Counts by derived status (Not Started / In Progress / Completed).
- Distribution by **priority**.
- **Needs attention** = **high-priority features that are Not Started** **and** **high-priority issues that are not started** (still in *Created*).
- **Removed:** progress by module and progress by version.

### F3 — Issue System
Stakeholders and contributors raise typed issues.

- **Type** (required): Bug Report, Change Request, Task, Improvement, Question / Investigation.
- Fields: title, type, priority (High/Medium/Low), description, **attachments** (browse / drag-and-drop / paste).
- **Lifecycle:** `Created → Accepted` **or** `Created → Rejected`.
  - **Rejecting requires a rejection reason**, which is **recorded as a comment** on the issue.
- Issues are filterable by type; each links to an issue detail view with comments.

### F4 — Document Hub
Central place for project references.

- Each document is **either** an uploaded file **or** an external link.
- Organized by category (Requirements, Business, Technical, Planning, Design, Releases, …).
- Admin/Contributor publish, rename, recategorize, replace, and remove documents.

### F5 — Commenting & Feedback
Lightweight discussion on work items.

- Comments are supported on **both features and issues**.
- **Threading is limited to two levels**: a top-level comment and a single layer of replies (no reply-to-a-reply).
- Comments are attributed to the named stakeholder/contributor (via magic link) or the delivery team.
- Rejection reasons for issues appear here as a (system) comment.

---

## 5. Admin capabilities
- **Project management:** create / update / archive / delete projects (admin only).
- **Magic-link management:** issue and revoke long-lived, name- and project-scoped links with a role (admin only).
- Feature, issue, document, and comment management (shared with Contributors).

---

## 6. Non-functional requirements
- **UI/UX:** Apple-like aesthetic — clean, apple liquid glass glassmorphism, mobile-first, clarity over density; dark/light theme with persistence.
- **Tech stack:** Blazor Web App, Tailwind CSS 4, SQLite + EF Core, Docker.
- **Auth:** Admin via appsettings in dev and environment variables in docker; external users via magic-link cookies scoped to permitted projects.
- **Security:** project-scoped access enforcement; sanitized file handling; revoked links rejected.
- **Persistence:** SQLite on a mounted volume; uploaded files on a mounted volume.

---

## 7. Out of scope (this phase)
- Email/SMS/push notifications.
- Self-service stakeholder registration.
- Multi-admin / DB-managed admin accounts.

---

## 8. Open questions
1. Should an **Accepted** issue have any later states (e.g. Done), or is Accepted terminal for now? *(Current design: Created → Accepted/Rejected only.)*
2. Should Contributors be able to delete features/documents, or only create/update?
3. Do magic links need optional expiry, or strictly revoke-only?
