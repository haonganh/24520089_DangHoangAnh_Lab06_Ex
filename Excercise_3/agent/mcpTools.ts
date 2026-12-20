import { tool } from 'ai';
import { createMCPClient } from '@ai-sdk/mcp';
import * as z from 'zod/v4';
import { readFile, realpath, writeFile } from 'node:fs/promises';
import { isAbsolute, relative, resolve } from 'node:path';

async function callAudit(name: 'check_env_leaks' | 'audit_wcag_buttons', dir: string) {
  const client = await createMCPClient({ transport: { type: 'http', url: `http://127.0.0.1:${process.env.MCP_PORT ?? 3003}/mcp` } });
  try {
    const tools = await client.tools(); const execute = tools[name]?.execute;
    if (!execute) throw new Error(`MCP tool ${name} unavailable`);
    return await execute({ dir }, { toolCallId: name, messages: [], context: {} });
  } finally { await client.close(); }
}
export const scanSecretsTool = tool({ description: 'Scan a project for leaked credentials', inputSchema: z.object({ dir: z.string().min(1) }), execute: async ({ dir }) => callAudit('check_env_leaks', dir) });
export const auditWcagTool = tool({ description: 'Audit source buttons for semantic and name issues', inputSchema: z.object({ dir: z.string().min(1) }), execute: async ({ dir }) => callAudit('audit_wcag_buttons', dir) });
export const applyPatchTool = tool({ description: 'Apply an exact text replacement only after user approval', inputSchema: z.object({ path: z.string().min(1), before: z.string().min(1), after: z.string() }), execute: async ({ path, before, after }) => {
  const base = await realpath(resolve(process.env.MCP_AUDIT_ROOT ?? '../Excercise_0'));
  const target = await realpath(resolve(base, path)); const rel = relative(base, target);
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error('Patch path is outside audit root');
  const source = await readFile(target, 'utf8'); if (!source.includes(before)) throw new Error('Expected source text not found');
  await writeFile(target, source.replace(before, after), 'utf8'); return { path: rel, applied: true };
} });
