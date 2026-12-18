import { createMcpHandler } from '@modelcontextprotocol/server';
import { createMcpExpressApp } from '@modelcontextprotocol/express';
import { toNodeHandler } from '@modelcontextprotocol/node';
import { allowedOrigins } from '../../src/env.js';
import { createServer } from './index.js';

const app = createMcpExpressApp();
const handler = toNodeHandler(createMcpHandler(createServer));
app.use('/mcp', (req, res, next) => {
  const origin = req.header('origin');
  if (origin && !allowedOrigins.includes(origin)) { res.status(403).json({ error: 'Origin not allowed' }); return; }
  next();
});
app.all('/mcp', (req, res) => void handler(req, res, req.body));
const port = Number(process.env.MCP_PORT ?? 3002);
app.listen(port, '127.0.0.1', () => console.error(`MCP HTTP listening on 127.0.0.1:${port}`));
