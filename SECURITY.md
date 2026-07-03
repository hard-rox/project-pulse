# Security Policy

## Supported versions

Project Pulse is pre-1.0. Security fixes are applied to the `main` branch and the
latest tagged release.

## Reporting a vulnerability

**Please do not open public issues for security vulnerabilities.**

Report privately via [GitHub Security Advisories](https://github.com/your-org/project-pulse/security/advisories/new)
or email **security@your-org.example**. We aim to acknowledge reports within a
few business days and will keep you informed of remediation progress.

When reporting, please include:

- A description of the issue and its impact
- Steps to reproduce (proof of concept if possible)
- Affected version / commit

## Security model & operator guidance

Project Pulse is self-hosted. A few deployment notes are important to its
security posture:

- **Admin credentials** are supplied via environment variables
  (`ProjectPulse__Admin__Username` / `ProjectPulse__Admin__Password`). Use a
  strong, unique password and keep it out of source control (use `.env` or your
  orchestrator's secret store).
- **Magic links** grant stakeholders access to one or more projects and remain
  valid while a project is active. Treat them as secrets: share over trusted
  channels, and revoke a stakeholder (or deactivate a project) to invalidate the
  link.
- **Always serve over HTTPS** in production so cookies and magic-link tokens are
  not exposed in transit. Terminate TLS at a reverse proxy in front of the app.
- **Uploaded files** are stored on the mounted `/data` volume. Restrict access to
  the host and volume.

We follow OWASP Top 10 guidance for application code (input validation,
authorization checks on every project-scoped operation, anti-forgery, etc.).
