import { ToolLoopAgent, isStepCount } from 'ai';
import { google } from '@ai-sdk/google';
import { applyPatch } from './tools.js';

export const qaAgent = new ToolLoopAgent({
  model: google('gemini-2.5-flash'),
  instructions: 'Inspect browser and source evidence. Report accessibility and runtime findings. Propose only targeted repairs. Stop when approval is required; never infer approval.',
  tools: { applyPatch },
  stopWhen: isStepCount(20),
  toolApproval: { applyPatch: 'user-approval' },
});
