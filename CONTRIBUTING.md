# Contributing to Project Pulse

Thanks for your interest in improving Project Pulse! This guide covers how to get
set up, the conventions we follow, and how to propose changes.

## Code of Conduct

This project is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By
participating you are expected to uphold it.

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/)
- [Node.js 20+](https://nodejs.org/) (for the Tailwind CSS build)
- Optional: Docker, for container builds

## Getting set up

```bash
git clone https://github.com/your-org/project-pulse.git
cd project-pulse
dotnet restore ProjectPulse.slnx
dotnet build ProjectPulse.slnx
```

Run the app (the Tailwind CSS build runs automatically via an MSBuild target):

```bash
ADMIN_USERNAME=admin ADMIN_PASSWORD=secret dotnet run --project src/ProjectPulse.Web
```

To iterate on styles, run the Tailwind watcher alongside the app:

```bash
cd src/ProjectPulse.Web && npm run watch:css
```

## Running tests

```bash
dotnet test ProjectPulse.slnx
```

## Current project scope

- Current phase is a UI demo rendered from hard-coded sample data.
- Do not introduce database/auth/file upload backend logic unless explicitly requested.
- Keep feature behavior consistent with [docs/PRD.md](docs/PRD.md) and `.github/copilot-instructions.md`.

## Coding conventions

- Conventions are enforced by [`.editorconfig`](.editorconfig); run
  `dotnet format` before committing.
- File-scoped namespaces, `Nullable` enabled.
- Prefer reusable shared UI components over duplicated Razor markup.
- Package versions are centralized in `Directory.Packages.props` (do not add
  `Version=` to `PackageReference`).

## Commit & pull request flow

1. Create a feature branch: `git checkout -b feature/short-description`.
2. Make focused commits ([Conventional Commits](https://www.conventionalcommits.org/)
   encouraged: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
3. Ensure `dotnet build` and `dotnet test` pass.
4. Update `CHANGELOG.md` under **Unreleased**.
5. Open a PR using the template; link any related issues.

## Reporting bugs & requesting features

Use the [issue templates](.github/ISSUE_TEMPLATE/). For security issues, follow
[SECURITY.md](SECURITY.md) instead of opening a public issue.
