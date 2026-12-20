# Exercise 3 engineering guardrails

- Keep exercise code, tests and docs under `Excercise_3/`; only root `AGENTS.md` and `.github/workflows/ci.yml` are exceptions.
- Use MCP 2026-07-28 v2 split SDK (`@modelcontextprotocol/server`, `@modelcontextprotocol/server/stdio`) and `zod/v4`. Ban legacy `@modelcontextprotocol/sdk` and `server.tool()`.
- Enable strict TypeScript, use no `any`, and narrow caught `unknown` errors.
- Send stdio diagnostics only to stderr. Bind Streamable HTTP to `127.0.0.1`; reject mismatched Origin with 403.
- Return `isError: true` with text and relevant `structuredContent` on recoverable failures; keep the server running.
- Limit agent execution with `stopWhen: isStepCount(15)` and require `toolApproval: { applyPatch: 'user-approval' }` before mutations.
- Reject GridFS packages, legacy React root and Firebase v8 APIs, hardcoded credentials, private keys and Heroku URLs.
- Audit semantic buttons, names, pressed state, keyboard focus and visible focus against WCAG 2.2 AA using Playwright/browser snapshots. Do not claim conformance without evidence.
- Before committing, run TypeScript, ESLint, Vitest and Playwright gates where configured. Make one atomic Conventional Commit per task and push it.
