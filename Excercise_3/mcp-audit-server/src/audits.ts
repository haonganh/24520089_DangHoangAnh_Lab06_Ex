import * as fs from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';

const ignored = new Set(['node_modules', '.git', 'dist', 'test-results', 'playwright-report']);
async function sourceFiles(root: string): Promise<string[]> {
  const files: string[] = [];
  async function walk(dir: string): Promise<void> {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      if (ignored.has(entry.name)) continue;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.isFile() && /\.(?:ts|tsx|js|jsx)$/.test(entry.name)) files.push(path);
    }
  }
  await walk(root);
  return files;
}
export type EnvAudit = { clean: boolean; findings: string[] };
export type WcagAudit = { compliant: boolean; violations: string[] };
export async function checkEnvLeaks(dir: string): Promise<EnvAudit> {
  const root = resolve(dir); const findings: string[] = [];
  const ignore = await fs.readFile(join(root, '.gitignore'), 'utf8').catch(() => '');
  for (const name of await fs.readdir(root)) {
    if (/^\.env(?:\..+)?$/.test(name) && name !== '.env.example' && !ignore.split(/\r?\n/).some(rule => rule.trim() === name || rule.trim() === '.env*' || rule.trim() === '.env')) findings.push(`${name}: environment file is not gitignored`);
  }
  const scanRoot = await fs.stat(join(root, 'src')).then(() => join(root, 'src')).catch(() => root);
  for (const file of await sourceFiles(scanRoot)) {
    const text = await fs.readFile(file, 'utf8'); const label = relative(root, file);
    if (/(?:api[_-]?key|secret|token|password)\s*[:=]\s*["'`]((?!your-|placeholder|example|process\.env|import\.meta\.env)[^"'`]{8,})["'`]/i.test(text) || /(?:sk_(?:test|live)_|AIza)[A-Za-z0-9_-]{12,}/.test(text) || /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/.test(text)) findings.push(`${label}: possible hardcoded credential`);
    if (/https?:\/\/[\w.-]+\.herokuapp\.com/i.test(text)) findings.push(`${label}: Heroku URL`);
  }
  return { clean: findings.length === 0, findings };
}
export async function auditWcagButtons(dir: string): Promise<WcagAudit> {
  const root = resolve(dir); const violations: string[] = [];
  for (const file of await sourceFiles(root)) {
    const text = await fs.readFile(file, 'utf8'); const label = relative(root, file);
    for (const match of text.matchAll(/<(div|span)\b[^>]*\bonClick\s*=[^>]*>/gs)) violations.push(`${label}: clickable <${match[1]}>; use a button`);
    for (const match of text.matchAll(/<button\b([^>]*?)(?:\/\s*>|>([\s\S]*?)<\/button>)/g)) {
      const attrs = match[1] ?? ''; const inner = match[2] ?? '';
      const plain = inner.replace(/<[^>]*>/g, '').replace(/\{[^}]*\}/g, '').trim();
      if (!plain && !/\baria-(?:label|labelledby)\s*=/.test(attrs)) violations.push(`${label}: button without accessible name`);
      if (/\b(?:Like|Verify|Share)\b/i.test(plain) && !/\baria-pressed\s*=/.test(attrs)) violations.push(`${label}: action button missing aria-pressed`);
    }
  }
  return { compliant: violations.length === 0, violations };
}
