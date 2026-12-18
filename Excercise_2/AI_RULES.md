# Engineering guardrails

- Keep all Exercise 2 files under `Excercise_2/`; preserve other exercise directories.
- Use the MCP 2026-07-28 v2 split SDK (`@modelcontextprotocol/server`) with `zod/v4`; never import `@modelcontextprotocol/sdk`.
- Register each tool with `server.registerTool(name, { description, inputSchema, outputSchema }, handler)` and strict schemas.
- Reserve stdio stdout for valid JSON-RPC frames. Send diagnostics to stderr only; never call `console.log()` from the stdio server.
- Bind Streamable HTTP to `127.0.0.1` and reject mismatched Origin headers with HTTP 403.
- Return `{ isError: true, content: [{ type: 'text', text }] }` for expected file and validation errors instead of crashing.
- Bound agent execution with `stopWhen: isStepCount(20)`. Require explicit human approval for `applyPatch` or any other file mutation.
- Use Playwright MCP `browser_snapshot` for accessibility evidence and Chrome DevTools MCP for LCP/INP, network/CORS/payload and console evidence. Never claim WCAG 2.2 AA compliance without checking it.
- Run strict typecheck and relevant transport/security checks before each atomic Conventional Commit; push each commit.
