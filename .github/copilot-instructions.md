# Project Pulse — Copilot instructions

## What this is
Project Pulse is a lightweight project-tracking app for **non-technical stakeholders**
(simplified roadmap, executive summary, document hub, issue intake, comments). See
[`docs/PRD.md`](../docs/PRD.md) for the full product spec.

**Current phase = UI demo only.** Pages render hard-coded sample data. There is **no**
database, authentication, file upload, CSV import, or notification backend yet. Do not
add real persistence or business logic unless explicitly asked.

## Stack
- **.NET 10** Blazor Web App, **Interactive Server** render mode (global).
- **Tailwind CSS v4** via a **Node/npm build pipeline** (`@tailwindcss/cli`).
  Input `src/ProjectPulse.Web/Styles/app.tailwind.css` → output `wwwroot/app.css`,
  built by the `TailwindBuild` MSBuild target in the `.csproj` (runs `npm run build:css`).
- Central Package Management (`Directory.Packages.props`), shared props
  (`Directory.Build.props`), `.slnx` solution, `.editorconfig`.

## Layout
```
ProjectPulse.slnx
Directory.Build.props / Directory.Packages.props / .editorconfig
docs/PRD.md
theme/                      # original static HTML/Tailwind reference — DO NOT ship, keep as design source
src/ProjectPulse.Web/
  App.razor Routes.razor _Imports.razor Program.cs
  Layout/      MainLayout, AppHeader, BottomNav, ReconnectModal
  Pages/       Summary(/), Features(/features), FeatureDetail(/features/{id}),
               Issues(/issues), IssueDetail(/issues/{id}), Documents(/documents)
  Shared/      ProgressBar, PriorityPill, StatusPill, TypePill, TagPill, CommentThread
  Data/          SampleData.cs (records + seed), StyleTokens.cs (helpers + class maps)
  Styles/app.tailwind.css
  wwwroot/       app.css (generated), theme.js
```

## Design system (port faithfully from `theme/`)
- Apple-like **glassmorphism**: `bg-white/55`, `backdrop-blur-glass`, `shadow-glass`,
  rounded-2xl/3xl cards, fixed radial-gradient background.
- **Dark mode = `class`** on `<html>`, persisted in `localStorage["pp-theme"]`. An
  anti-flash inline script in `App.razor` sets the class before first paint;
  `wwwroot/theme.js` toggles it.
- Brand palette + tokens live in the Tailwind `@theme` block; mirror `theme/assets/app.js`
  exactly for status/priority/type colors.

## Domain rules (keep consistent with PRD)
- Feature **status is derived from completion %**: `0` = Not Started, `1–99` = In Progress,
  `100` = Completed. Never store status separately.
- Priority scale: **High / Medium / Low** (Must / Should / Could).
- Issue lifecycle: `Created → Accepted` or `Created → Rejected` (rejection needs a reason,
  surfaced as a system comment).
- Comment threads are **max 2 levels** (top-level + one reply layer).
- "Needs attention" = High-priority features that are Not Started **and** High-priority
  issues still in Created.

## Conventions
- File-scoped namespaces, nullable enabled, implicit usings, `var`, collection expressions.
- Keep Razor markup matching the theme's Tailwind classes; centralize repeated class
  strings in `StyleTokens.cs` / small Shared components rather than copy-pasting.
- Sample data is the single source of truth — edit it in `Data/SampleData.cs`.

## Build / run
```
dotnet build ProjectPulse.slnx      # runs TailwindBuild, emits wwwroot/app.css
dotnet run --project src/ProjectPulse.Web
```
The MSBuild target installs npm dependencies when needed, then builds `wwwroot/app.css`.
