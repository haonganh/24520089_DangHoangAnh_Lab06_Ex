import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { auditWcagButtons, checkEnvLeaks } from './audits.js';

const EnvOutput = z.object({ clean: z.boolean(), findings: z.array(z.string()) });
const WcagOutput = z.object({ compliant: z.boolean(), violations: z.array(z.string()) });
export function createServer() {
  const server = new McpServer({ name: 'mcp-audit-server', version: '2.0.0' });
  server.registerTool('check_env_leaks', { description: 'Scans project src/ for hardcoded API keys, secrets, un-gitignored .env files, or Heroku URLs', inputSchema: z.object({ dir: z.string().min(1) }), outputSchema: EnvOutput }, async ({ dir }) => {
    console.error(`Scanning ${dir} for credential leaks`);
    try { const result = await checkEnvLeaks(dir); return { isError: !result.clean, content: [{ type: 'text', text: result.clean ? 'Clean: Zero leaked credentials detected.' : result.findings.join('\n') }], structuredContent: result }; }
    catch (err: unknown) { const message = err instanceof Error ? err.message : 'Audit failed'; const result = { clean: false, findings: [message] }; return { isError: true, content: [{ type: 'text', text: message }], structuredContent: result }; }
  });
  server.registerTool('audit_wcag_buttons', { description: 'Scans frontend component code to ensure interactive elements use semantic buttons with accessible names and aria attributes', inputSchema: z.object({ dir: z.string().min(1) }), outputSchema: WcagOutput }, async ({ dir }) => {
    console.error(`Scanning ${dir} for button accessibility`);
    try { const result = await auditWcagButtons(dir); return { isError: !result.compliant, content: [{ type: 'text', text: result.compliant ? 'Compliant: No button issues detected by this source audit.' : result.violations.join('\n') }], structuredContent: result }; }
    catch (err: unknown) { const message = err instanceof Error ? err.message : 'Audit failed'; const result = { compliant: false, violations: [message] }; return { isError: true, content: [{ type: 'text', text: message }], structuredContent: result }; }
  });
  return server;
}
