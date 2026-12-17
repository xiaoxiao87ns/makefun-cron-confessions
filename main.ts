import * as fs from 'node:fs';
import * as path from 'node:path';

const line =
  "Sorry, I read 'monthly' as 'every minute' and sent January's report 43,200 times before lunch.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), 'output');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), line + '\n', 'utf8');
