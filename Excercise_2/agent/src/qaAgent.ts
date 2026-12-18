import { ToolLoopAgent, isStepCount } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { applyPatch } from './tools.js';
import { connectQaTools } from './browserQa.js';

export function createQaAgent(browserTools: Awaited<ReturnType<typeof connectQaTools>>['tools']) { return new ToolLoopAgent({
  model: createGoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY })('gemini-2.5-flash'),
  instructions: 'Use Playwright browser_snapshot to inspect names, roles, headings, focus and keyboard navigation against WCAG 2.2 AA. Use Chrome DevTools MCP to inspect LCP, INP, network waterfall, CORS, payload size and console errors. Use custom MCP inspection before proposing a repair. Report observations with evidence; never assume compliance or approval.',
  tools: { ...browserTools, applyPatch },
  stopWhen: isStepCount(20),
  toolApproval: { applyPatch: 'user-approval' },
}); }
