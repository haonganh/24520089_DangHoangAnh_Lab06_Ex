import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';

const errorResult = (error: unknown) => ({ isError: true as const, content: [{ type: 'text' as const, text: error instanceof Error ? error.message : 'Unexpected file error' }] });
async function componentPath(path: string) {
  const base = await realpath(resolve(process.env.MCP_WORKSPACE ?? '../Excercise_0/src'));
  const target = await realpath(resolve(base, path));
  const rel = relative(base, target);
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error('Path is outside the component workspace');
  return target;
}
export function createServer() {
  const server = new McpServer({ name: 'lab6-web-dev', version: '1.0.0' });
  server.registerTool('inspectComponent', { description: 'Read a component source file within the configured workspace', inputSchema: z.object({ path: z.string().min(1) }), outputSchema: z.object({ path: z.string(), source: z.string() }) }, async ({ path }) => {
    try { const source = await readFile(await componentPath(path), 'utf8'); return { content: [{ type: 'text', text: source }], structuredContent: { path, source } }; }
    catch (error) { return errorResult(error); }
  });
  server.registerTool('proposePatch', { description: 'Propose a source replacement diff without changing files', inputSchema: z.object({ path: z.string().min(1), before: z.string().min(1), after: z.string() }), outputSchema: z.object({ path: z.string(), diff: z.string() }) }, async ({ path, before, after }) => {
    try { const source = await readFile(await componentPath(path), 'utf8'); if (!source.includes(before)) throw new Error('Expected source text was not found'); const diff = `--- a/${path}\n+++ b/${path}\n@@ proposal @@\n-${before.split('\n').join('\n-')}\n+${after.split('\n').join('\n+')}`; return { content: [{ type: 'text', text: diff }], structuredContent: { path, diff } }; }
    catch (error) { return errorResult(error); }
  });
  return server;
}
