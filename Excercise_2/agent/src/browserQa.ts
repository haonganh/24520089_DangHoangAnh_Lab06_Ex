import { createMCPClient } from '@ai-sdk/mcp';
import { StdioMCPTransport } from '@ai-sdk/mcp/mcp-stdio';

export async function connectQaTools() {
  const npm = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const clients: Array<{ close(): Promise<void> }> = [];
  try {
    const custom = await createMCPClient({ transport: { type: 'http', url: `http://127.0.0.1:${process.env.MCP_PORT ?? 3002}/mcp` } }); clients.push(custom);
    const playwright = await createMCPClient({ transport: new StdioMCPTransport({ command: npm, args: ['-y', '@playwright/mcp', '--isolated', '--headless'] }) }); clients.push(playwright);
    const devtools = await createMCPClient({ transport: new StdioMCPTransport({ command: npm, args: ['-y', 'chrome-devtools-mcp'] }) }); clients.push(devtools);
    const tools = { ...await custom.tools(), ...await playwright.tools(), ...await devtools.tools() };
    return { tools, close: async () => { await Promise.all(clients.map(client => client.close())); } };
  } catch (error) { await Promise.all(clients.map(client => client.close())); throw error; }
}
