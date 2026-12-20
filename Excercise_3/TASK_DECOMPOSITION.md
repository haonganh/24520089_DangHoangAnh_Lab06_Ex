# Exercise 3.1, 3.2 and Sprint 3 task decomposition

Status: Phase 1 planned. Work in task order, commit each task separately, and keep implementation under `Excercise_3/`. Root `AGENTS.md` and `.github/workflows/ci.yml` are the required exceptions.

| ID | Status | Exact target files | Depends on | Verifiable acceptance |
| --- | --- | --- | --- | --- |
| T01 | Done | `Excercise_3/package.json`, `package-lock.json`, `tsconfig.json`, `.env.example`, `eslint.config.mjs`, `vitest.config.ts`, `playwright.config.ts` | Phase 1 | Strict TypeScript, ESLint, Vitest, Playwright commands exist and pass at scaffold stage; MCP v2 split SDK and Zod v4 only. |
| T02 | Done | `Excercise_3/mcp-audit-server/src/audits.ts`, `index.ts`, `stdio.ts` | T01 | Explicit `registerTool` contracts for `check_env_leaks` and `audit_wcag_buttons`; clean and defect outputs have text + structured content; failures set `isError`; stdio stdout has only JSON-RPC. |
| T03 | Done | `Excercise_3/mcp-audit-server/src/http.ts` | T02 | Streamable HTTP binds `127.0.0.1`; mismatched Origin returns 403; same tool contracts work over HTTP. |
| T04 | Done | `Excercise_3/agent/mcpTools.ts`, `qaAgent.ts` | T02 | Agent tool wrappers call MCP audit server; `stopWhen: isStepCount(15)`; `applyPatch` requires `user-approval` and cannot write silently. |
| T05 | Done | `Excercise_3/tests/auditServer.test.ts` | T02,T03 | Vitest plants a fake secret, Heroku URL, clickable div and unlabelled button; both audits return `isError` and structured findings; clean fixtures pass; HTTP origin mismatch is 403. |
| T06 | E2E done; MCP snapshot pending | `Excercise_3/tests/e2e/socialFeed.spec.ts`, `playwright.config.ts` | T01,T05 | Sprint 1 social feed exposes named headings/buttons, dynamic `aria-pressed`, keyboard focus and visible focus; Playwright MCP `browser_snapshot` findings are recorded against WCAG 2.2 AA, not assumed. |
| T07 | Done | `.github/workflows/ci.yml`, `Excercise_3/README.md`, `Excercise_3/TASK_DECOMPOSITION.md` | T01-T06 | CI runs typecheck, lint, Vitest and Playwright; documentation records observed results, limitations and scoped `AGENTS.md` precedence. |

## Verification mapping

| Task | AAIF governance | Four CI gates | MCP v2 + structured errors | Secret/WCAG tools | Bounded approval | Defect tests and browser QA |
| --- | --- | --- | --- | --- | --- | --- |
| T01 | Root + scoped rules | Commands/config | Packages | N/A | N/A | Test tooling |
| T02 | Follow scoped rules | Typecheck/lint | Registration, stdio | Both audits | N/A | Fixtures later |
| T03 | Follow scoped rules | Typecheck/lint | HTTP 403 | Same tools | N/A | Origin test later |
| T04 | Follow scoped rules | Typecheck/lint | MCP wrappers | Audit calls | 15 steps + approval | N/A |
| T05 | Follow scoped rules | Vitest | Error frames | Intentional defects | N/A | Assertions |
| T06 | Follow scoped rules | Playwright | N/A | Accessibility roles | N/A | Snapshot, keyboard, focus |
| T07 | Document precedence | All four in CI | Final scan | Final scan | Final scan | Record evidence |

Verification before every commit: run all configured gates that can execute at that stage, inspect for banned imports/stdout logging/secrets, update the task status, then stage only files for that task. Exercise 3.2 emphasizes evidence-based verification rather than unverified code generation; no labor-market statistics are asserted here.

## Browser evidence

Playwright E2E passed on the Sprint 1 Vite app using installed Chrome: three tests covered landmarks and headings, labelled auth/evidence dialogs, Escape and focus restoration, and a mounted real `PostStream` component with Like/Verify/Share names, keyboard focus and dynamic `aria-pressed`. The page's ARIA snapshot contained the Evidence stream heading. A separate Playwright MCP `browser_snapshot` invocation was attempted twice but navigation did not complete on this Windows host; the MCP-specific snapshot remains pending and is not reported as passing. GitHub Actions run `50610566464` completed successfully with all four CI gates.








