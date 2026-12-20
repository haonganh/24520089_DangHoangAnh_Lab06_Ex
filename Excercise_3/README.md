# Lab 6 Exercise 3: Web-dev audit and QA agent

This package implements a local MCP v2 audit server, a bounded agent and four verification gates. Root `AGENTS.md` sets repository-wide rules; this directory's `AGENTS.md` adds scoped MCP and approval rules.

## Local setup

Use Node.js 22 or newer. From `Excercise_3/`, run `npm ci`. For E2E, also run `npm ci` in `../Excercise_0/` and install a browser with `npx playwright install chromium`, or use installed Chrome with `PLAYWRIGHT_BROWSER_CHANNEL=chrome`.

Commands from `Excercise_3/`:

```text
npm run typecheck
npm run lint
npm run test
npx playwright test
npm run start:stdio
npm run start:http
```

`start:stdio` and `start:http` first bundle TypeScript with esbuild, then run Node. The HTTP endpoint is `http://127.0.0.1:3003/mcp`, bound to loopback only. Set `MCP_ALLOWED_ORIGINS` to a comma-separated allowlist. stdio logs only to stderr. The MCP tools are `check_env_leaks` and `audit_wcag_buttons`; both return text and structured results, with `isError` on findings or recoverable failures.

Copy `.env.example` to a local `.env` only when needed; never commit real credentials. The agent uses the AI Gateway model in `QA_MODEL`, stops after 15 steps and waits for explicit approval before `applyPatch` writes. No agent run is claimed without a configured AI Gateway key.

## Verification evidence

- TypeScript strict mode and ESLint passed with zero errors.
- Vitest passed 4 tests using deliberately planted fake secret, Heroku URL, clickable div, unnamed button, clean fixture and invalid Origin. MCP tool results included `isError` and `structuredContent` when defects were found.
- Playwright E2E passed 3 tests against the Sprint 1 Vite app using installed Chrome. It verified headings/landmarks, labelled dialogs, Escape and focus behavior, and Like/Verify/Share names, focus and dynamic `aria-pressed` in the real `PostStream` component.
- An ARIA snapshot from Playwright contained the Evidence stream heading. Playwright MCP `browser_snapshot` was attempted but its separate browser launch did not complete on this Windows host. That MCP-specific check and a full WCAG 2.2 AA audit remain open.
- GitHub Actions runs the four gates on Ubuntu, installing Chromium for Playwright. Check the workflow result before treating CI as passing on GitHub.
