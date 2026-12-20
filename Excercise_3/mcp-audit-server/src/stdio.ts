import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createServer } from './index.js';
void serveStdio(createServer);
console.error('mcp-audit-server ready on stdio');
