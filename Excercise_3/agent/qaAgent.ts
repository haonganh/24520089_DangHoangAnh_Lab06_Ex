import { ToolLoopAgent, isStepCount } from 'ai';
import { scanSecretsTool, auditWcagTool, applyPatchTool } from './mcpTools.js';

export const qaAgent = new ToolLoopAgent({
  model: process.env.QA_MODEL ?? 'anthropic/claude-3-5-sonnet-20241022',
  instructions: 'Autonomously audit project files for WCAG 2.2 AA violations and secret leaks. Never apply patches without approval. Report exact source evidence and uncertainty.',
  tools: { scanSecrets: scanSecretsTool, auditWcag: auditWcagTool, applyPatch: applyPatchTool },
  stopWhen: isStepCount(15),
  toolApproval: { applyPatch: 'user-approval' },
});
