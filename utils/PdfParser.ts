import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const PARSE_SCRIPT = path.join(process.cwd(), 'utils', 'parse-pdf.js');

export async function parsePdf(filePath: string): Promise<string> {
  // Run pdf-parse in a standalone CJS Node script to avoid Playwright's ESM bundler issues
  const text = execSync(`node "${PARSE_SCRIPT}" "${filePath}"`, {
    encoding: 'utf-8',
    maxBuffer: 20 * 1024 * 1024,
  });
  return text;
}

export function pdfContains(pdfText: string, value: string): boolean {
  return pdfText.toLowerCase().includes(value.toLowerCase().trim());
}

export function ensureDownloadDir(dir: string): void {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function latestFileIn(dir: string, ext: string): string | null {
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir)
    .filter((f) => f.endsWith(ext))
    .map((f) => ({ name: f, mtime: fs.statSync(path.join(dir, f)).mtimeMs }))
    .sort((a, b) => b.mtime - a.mtime);
  return files.length > 0 ? path.join(dir, files[0].name) : null;
}
