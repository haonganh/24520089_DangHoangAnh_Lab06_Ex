# Exercise 2.1, 2.2 and Sprint 3 task decomposition

Status: Phase 1 planning. All paths below are inside `Excercise_2/`; each task is committed separately in ID order.

| ID | Status | Target files | Depends on | Acceptance criteria |
| --- | --- | --- | --- | --- |
| T01 | Planned | `package.json`, `package-lock.json`, `tsconfig.json`, `.env.example` | Phase 1 | Strict TypeScript passes; install modern MCP v2 split SDK, Zod v4, AI SDK/Gemini and browser MCP dependencies; no legacy SDK. |
| T02 | Planned | `mcp-server/src/index.ts`, `mcp-server/src/tools.ts` | T01 | Read-only component lookup and structured patch proposal registered via `server.registerTool(name, { description, inputSchema, outputSchema }, handler)`; expected failures return `isError` content; no disk writes. |
| T03 | Planned | `mcp-server/src/stdio.ts`, `mcp-server/src/http.ts` | T02 | stdio emits JSON-RPC only on stdout; diagnostics use stderr. Streamable HTTP binds `127.0.0.1`, rejects mismatched Origin with 403, and handles client sessions safely. |
| T04 | Planned | `agent/src/qaAgent.ts`, `agent/src/tools.ts` | T02,T03 | Bounded `ToolLoopAgent` uses `stopWhen: isStepCount(20)` and `toolApproval: { applyPatch: 'user-approval' }` or equivalent SDK approval gate; no autonomous file mutation. |
| T05 | Planned | `mcp.config.json`, `agent/src/browserQa.ts` | T03,T04 | Connect custom, `@playwright/mcp` and `chrome-devtools-mcp`; inspect `browser_snapshot` accessibility tree for headings, names, roles, keyboard access, focus and WCAG 2.2 AA; inspect LCP/INP, CORS, payload and console evidence. |
| T06 | Planned | `README.md`, `TASK_DECOMPOSITION.md` | T01-T05 | Reproducible local setup, transport/security tests, bounded-loop checks, limitations and verified results documented. |

## Verification mapping

| Task | MCP v2 + Zod v4 | Explicit tool schemas | Transport and error frames | Bounded approval loop | Browser QA and WCAG 2.2 AA | Governance |
| --- | --- | --- | --- | --- | --- | --- |
| T01 | Dependency and typecheck | N/A | N/A | Dependency check | Browser MCP dependencies | `AGENTS.md` |
| T02 | Imports | Register both schemas | `isError` responses | Patch is proposal only | Source lookup | No legacy imports |
| T03 | Server runtime | Retain contracts | stdout, 127.0.0.1, 403 | N/A | N/A | No stdout logging |
| T04 | SDK integration | Agent tool schemas | Handle tool errors | 20 steps + approval | QA orchestration | No silent writes |
| T05 | MCP clients | N/A | Local transport | Read-only audits | Snapshot, focus, LCP/INP, network, console | Evidence-based reports |
| T06 | Recheck | Recheck | Test 403 and error frame | Test approval | Record WCAG findings | Final audit |

Before each commit run `npx tsc --noEmit`, inspect banned imports and stdout logging, run applicable transport/agent tests, update task status, then stage and commit only that task's files. Browser accessibility and performance findings must be reported as observations, not assumed compliance.
