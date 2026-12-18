import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createServer } from './index.js';
void serveStdio(createServer);
console.error('Lab 6 MCP server ready on stdio');
