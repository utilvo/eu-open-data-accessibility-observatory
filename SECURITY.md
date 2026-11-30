# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `1.0.x` | Yes |

## Security & Privacy Architecture

- **Zero Server-Side File Handling:** All binary PDF (`ISO 14289-1` / `EN 301 549 Clause 10`) and tabular (`CSV` / `JSON-stat 2.0`) inspections execute strictly inside local `Uint8Array` / UTF-8 memory buffers.
- **Zero Runtime Dependencies:** Built exclusively on native ECMAScript Modules (`Node >= 18` and modern browsers) to eliminate third-party supply-chain risk.
- **Strict Content-Security-Policy:** Outbound browser `connect-src` requests are restricted exclusively to official European public-sector open-data endpoints (`datos.gob.es`, `data.gouv.fr`, `data.europa.eu`, `api.dane.gov.pl`).

## Reporting a Vulnerability

Please report security vulnerabilities via email to **info@utilvo.com** (`Utilvo Security & Open-Data Lab`). Reports are acknowledged within 48 hours.
