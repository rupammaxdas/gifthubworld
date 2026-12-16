# Security Policy

## Project

**Gift Hub World**  
Website: https://rupammaxdas.github.io/gifthubworld/  
Repository: https://github.com/rupammaxdas/gifthubworld

Gift Hub World is a React/Vite application with Firebase Authentication and Cloud Firestore. The repository also contains a Node.js/Express server for server-side AI preview generation. The public GitHub Pages build does not provide a private server runtime; server-only endpoints and secrets must be hosted on a trusted backend.

## Supported Versions

Security fixes are provided for the latest version available on the `main` branch.

| Version | Supported |
| --- | --- |
| Latest version on `main` | ✅ |
| Older commits and versions | ❌ |

## Reporting a Vulnerability

Please report suspected security vulnerabilities privately and responsibly.

1. Open the repository's **Security** tab: https://github.com/rupammaxdas/gifthubworld/security
2. Use **Report a vulnerability** to submit a private vulnerability report, if that feature is enabled for this repository.
3. If private vulnerability reporting is unavailable, contact the repository owner through their GitHub profile: https://github.com/rupammaxdas

When reporting, include:
- A clear description of the potential vulnerability.
- The affected page, file, or component.
- Steps to reproduce the issue.
- The potential security impact.
- Any proof-of-concept details that can be shared safely.

**Please do not** publish exploitable details in a public issue or pull request before the issue has been reviewed.

## Response and Disclosure

Reports will be reviewed as soon as reasonably possible. Please allow time for investigation and remediation. The reporter will be informed when the issue has been assessed and, where appropriate, when a fix is available.

Please coordinate public disclosure with the repository owner.

## Scope

This policy covers security issues in the Gift Hub World website and its repository, including:
- HTML, CSS, and JavaScript source code.
- Client-side handling of user input and links.
- Third-party scripts, libraries, and dependencies used by the website.
- Firebase Authentication and Cloud Firestore security rules.
- The Node.js/Express API and its server-side environment configuration.
- GitHub Actions workflows and repository configuration.

## Security Best Practices

- Never commit passwords, API keys, access tokens, service-account files, private keys, or production environment files.
- Treat any credential found in a public commit or build artifact as compromised. Revoke or rotate it immediately; deleting it from the latest commit does not remove it from Git history.
- Provision administrator records through a trusted Firebase Admin SDK or Firebase Console process, never from a browser client.
- Keep Firestore rules default-deny and test access for anonymous, authenticated customer, and admin roles.
- Do not expose customer orders from local browser storage as trusted administrator data.
- Use repository rulesets to protect the default branch and require review and passing security checks.
- Keep third-party dependencies and scripts up to date.
- Validate and safely handle any user-provided input.
- Use HTTPS for website links and external resources.
- Review changes before merging them into the `main` branch.

---

Thank you for helping keep Gift Hub World and its visitors safe.
