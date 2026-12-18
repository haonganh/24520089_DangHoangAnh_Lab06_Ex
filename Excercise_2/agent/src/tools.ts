import { tool } from 'ai';
import * as z from 'zod/v4';
import { readFile, realpath, writeFile } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';

async function safePath(path: string) {
  const base = await realpath(resolve(process.env.MCP_WORKSPACE ?? '../Excercise_0/src'));
  const target = await realpath(resolve(base, path));
  const rel = relative(base, target);
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error('Path outside workspace');
  return target;
}
export const applyPatch = tool({ description: 'Replace exact source text after explicit human approval', inputSchema: z.object({ path: z.string().min(1), before: z.string().min(1), after: z.string() }), execute: async ({ path, before, after }) => { const target = await safePath(path); const source = await readFile(target, 'utf8'); if (!source.includes(before)) throw new Error('Expected text not found; patch was not applied'); await writeFile(target, source.replace(before, after), 'utf8'); return { path, applied: true }; } });
