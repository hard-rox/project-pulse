<div align="center">

# Project Pulse

**Keep non-technical stakeholders informed, aligned, and engaged — without exposing them to the complexity of development tools.**

[![CI](https://github.com/your-org/project-pulse/actions/workflows/ci.yml/badge.svg)](https://github.com/your-org/project-pulse/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![.NET](https://img.shields.io/badge/.NET-10-512BD4.svg)](https://dotnet.microsoft.com/)

</div>

---

Project Pulse is a self-hosted stakeholder alignment app. A single operator (you)
runs projects; stakeholders get a friendly, mobile-first view of progress and a
simple way to give feedback.

## Current status

- UI demo only.
- Pages render hard-coded sample data from `src/ProjectPulse.Web/Data/SampleData.cs`.
- No database, authentication, upload backend, or notification services yet.
- `theme/` is the static design reference; app pages in `src/ProjectPulse.Web/` mirror it.

## Features

- **Summary dashboard** — executive snapshot of progress and priorities.
- **Features** — list + detail views with derived status from completion %.
- **Issues** — list + detail views with priority/type pills and comments.
- **Documents** — simple document hub demo view.
- **Comment threads** — shared comment UI with two-level threading.
- **Theme parity** — glassmorphism styling and dark mode behavior ported from `theme/`.

## Tech stack

| Concern        | Choice                                              |
| -------------- | --------------------------------------------------- |
| Web            | .NET 10 Blazor Web App (Interactive Server)         |
| Styling        | Tailwind CSS v4 (mobile-first)                      |
| Data           | In-memory sample data (`SampleData.cs`)             |
| Scope          | UI demo (no persistence/auth/file upload backend)   |

## Current architecture

```
ProjectPulse.Web/        # Blazor UI demo app (single project)
docs/PRD.md              # Product requirements (target behavior)
theme/                   # Static HTML/Tailwind visual reference
```

The current implementation is intentionally focused on UI composition and styling.

## Quick start (local)

Prerequisites: [.NET 10 SDK](https://dotnet.microsoft.com/), [Node.js 20+](https://nodejs.org/).

```bash
# Build (runs TailwindBuild and emits wwwroot/app.css)
dotnet build ProjectPulse.slnx

# Run
dotnet run --project src/ProjectPulse.Web
```

Open the localhost URL printed in the console.

## Project structure

```
project-pulse/
├── docs/
│   └── PRD.md                          # product requirements
├── src/
│   └── ProjectPulse.Web/               # Blazor Web App + Tailwind demo
│      ├── Data/                        # sample records and UI token helpers
│      ├── Layout/                      # app shell components
│      ├── Pages/                       # route pages
│      ├── Shared/                      # reusable UI components
│      ├── Styles/app.tailwind.css      # Tailwind input
│      └── wwwroot/app.css              # generated CSS
├── theme/                              # static design source (reference only)
├── Directory.Build.props · Directory.Packages.props · ProjectPulse.slnx
```

## Documentation

- [Product Requirements Document](docs/PRD.md)

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) and our
[Code of Conduct](CODE_OF_CONDUCT.md).

## License

Licensed under the [MIT License](LICENSE).
