# Security Policy — RAKSHAK AI

## Supported Versions

| Version | Supported |
|---------|-----------|
| 2.x     | ✅ Yes     |
| 1.x     | ❌ No      |

## Reporting a Vulnerability

**DO NOT** file a public GitHub issue for security vulnerabilities.

Instead, email: **Aashish1675kumar@gmail.com**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

We will respond within **72 hours** and issue a fix within **7 days** for critical vulnerabilities.

## Security Features

- JWT with short expiry (30min access, 7d refresh)
- RBAC — Citizen / Police / Cyber Cell Admin roles
- Rate limiting: 100 req/min (public), 1000 req/min (authenticated)
- Input validation via Pydantic v2
- SQL injection protection (parameterized queries via SQLAlchemy)
- XSS protection headers
- CORS restricted to allowed origins
- File upload validation (MIME type + size limits)
- Audit logging for all sensitive operations
- Secrets via environment variables (never committed)
