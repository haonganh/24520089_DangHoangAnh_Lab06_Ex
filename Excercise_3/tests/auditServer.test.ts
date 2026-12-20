import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Server } from 'node:http';
import { createMCPClient, type MCPClient } from '@ai-sdk/mcp';
import { app } from '../mcp-audit-server/src/http.js';

let server: Server; let client: MCPClient; let baseUrl = ''; let fixture = '';
async function call(name: 'check_env_leaks' | 'audit_wcag_buttons', dir: string) {
  const tool = (await client.tools())[name];
  if (!tool?.execute) throw new Error(`Missing ${name} tool`);
  const result = await tool.execute({ dir }, { toolCallId: name, messages: [], context: {} });
  return result as unknown as { isError?: boolean; structuredContent?: unknown };
}
beforeAll(async () => {
  server = await new Promise<Server>(resolve => { const running = app.listen(0, '127.0.0.1', () => resolve(running)); });
  const address = server.address(); if (!address || typeof address === 'string') throw new Error('Missing port');
  baseUrl = `http://127.0.0.1:${address.port}`;
  client = await createMCPClient({ transport: { type: 'http', url: `${baseUrl}/mcp` } });
  fixture = await mkdtemp(join(tmpdir(), 'lab6-audit-')); await mkdir(join(fixture, 'src'));
});
afterAll(async () => { await client?.close(); await new Promise<void>(resolve => server?.close(() => resolve())); if (fixture) await rm(fixture, { recursive: true, force: true }); });
describe('MCP audit tools', () => {
  it('reports planted secrets and Heroku URLs as structured errors', async () => {
    const fakeKey = 'sk_' + 'test_1234567890abcdef';
    const fakeUrl = 'https://demo.' + 'herokuapp.com';
    await writeFile(join(fixture, 'src', 'leak.ts'), `const API_KEY = "${fakeKey}";\nconst endpoint = "${fakeUrl}";\n`);
    await writeFile(join(fixture, '.env'), 'FAKE_TOKEN=fixture-only');
    const result = await call('check_env_leaks', fixture);
    expect(result.isError).toBe(true); expect(result.structuredContent).toMatchObject({ clean: false });
    expect(JSON.stringify(result.structuredContent)).toMatch(/hardcoded credential|Heroku URL|not gitignored/);
  });
  it('reports clickable divs and unnamed buttons as structured errors', async () => {
    await writeFile(join(fixture, 'src', 'Broken.tsx'), '<div className="post__option" onClick={() => 1}>Like</div><button />');
    const result = await call('audit_wcag_buttons', join(fixture, 'src'));
    expect(result.isError).toBe(true); expect(result.structuredContent).toMatchObject({ compliant: false });
    expect(JSON.stringify(result.structuredContent)).toMatch(/clickable <div>|without accessible name/);
  });
  it('returns clean structured output for clean fixtures', async () => {
    const clean = await mkdtemp(join(tmpdir(), 'lab6-clean-'));
    try { await mkdir(join(clean, 'src')); await writeFile(join(clean, '.gitignore'), '.env\n'); await writeFile(join(clean, 'src', 'Safe.tsx'), '<button aria-label="Like post" aria-pressed={false}>Like</button>');
      expect((await call('check_env_leaks', clean)).structuredContent).toEqual({ clean: true, findings: [] });
      expect((await call('audit_wcag_buttons', join(clean, 'src'))).structuredContent).toEqual({ compliant: true, violations: [] });
    } finally { await rm(clean, { recursive: true, force: true }); }
  });
  it('rejects a mismatched Origin with 403', async () => {
    const response = await fetch(`${baseUrl}/mcp`, { method: 'POST', headers: { Origin: 'https://wrong.example', 'Content-Type': 'application/json' }, body: '{}' });
    expect(response.status).toBe(403);
  });
});
