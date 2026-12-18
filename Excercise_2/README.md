# Lab 6 Exercise 2: local MCP and QA agent

This exercise keeps the MCP server and QA agent in this directory. It does not alter the Sprint 1 or Sprint 2 apps.

## Setup

1. Use Node.js 22 or newer and run `npm install` in `Excercise_2/`.
2. Copy `.env.example` to a local `.env` and set `GEMINI_API_KEY` only if running agent QA. Do not commit `.env`.
3. Start a local app, such as `Excercise_0` with `npm run dev` on `127.0.0.1:5173`.
4. Start `npm run start:http` in this directory. The MCP HTTP endpoint is `http://127.0.0.1:3002/mcp` and binds to loopback only. `npm run start:stdio` is available for MCP hosts. Logs go to stderr.
5. Run `npm run qa` after the app and MCP server are running. The agent connects to the custom server, Playwright MCP and Chrome DevTools MCP. It stops after 20 steps. A proposed `applyPatch` returns an approval request; the supplied runner never auto-approves it.

`mcp.config.json` shows the three servers for an MCP host. Set `MCP_WORKSPACE` to the source directory to inspect. Paths outside that directory are rejected, including symlink escapes.

## Verification performed

- `npx tsc --noEmit` passed with strict mode.
- HTTP request to `/mcp` with `Origin: https://evil.example` returned 403.
- `inspectComponent` on a nonexistent file returned `isError: true` and a text message without terminating the HTTP server.
- Source inspection found explicit Zod v4 tool schemas, a 20-step limit, an `applyPatch` approval gate, loopback HTTP binding, and no stdio stdout logging.

## Verification still needed

- A real Gemini QA run needs a valid `GEMINI_API_KEY`, an app URL and browser binaries. The Playwright accessibility snapshot, Chrome DevTools traces, LCP/INP, network waterfall and console findings have not been collected here. No WCAG 2.2 AA claim is made without those observations.
- The first Playwright MCP browser launch was blocked by a profile-directory permission error; isolated headless mode avoided that directory but the snapshot attempt did not complete locally and was stopped. Browser QA remains pending.
- `tsx` startup on this Windows Node 26 environment raised `uv_os_get_passwd ENOMEM`; the HTTP checks used an esbuild-bundled temporary entry and Node directly. The temporary bundle was removed after testing.
