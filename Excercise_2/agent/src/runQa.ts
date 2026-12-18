import { connectQaTools } from './browserQa.js';
import { createQaAgent } from './qaAgent.js';

if (!process.env.GEMINI_API_KEY) throw new Error('Set GEMINI_API_KEY before running agent QA');
const site = process.env.QA_SITE_URL ?? 'http://127.0.0.1:5173/';
const connection = await connectQaTools();
try {
  const agent = createQaAgent(connection.tools);
  const result = await agent.generate({ prompt: `Audit ${site} using browser_snapshot and Chrome DevTools MCP. Inspect accessibility, focus, LCP, INP, network/CORS/payload and console. Use component inspection for findings. Propose only targeted patches and stop for user approval before any applyPatch.` });
  process.stdout.write(result.text + '\n');
  if (result.content.some(part => part.type === 'tool-approval-request')) process.stderr.write('Approval required: no patch was applied.\n');
} finally { await connection.close(); }
