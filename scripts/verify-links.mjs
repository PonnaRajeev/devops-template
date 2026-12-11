import * as fs from 'node:fs';
import * as path from 'node:path';

let brokenCount = 0;

function readFileWithRetry(filePath, retries = 5) {
  for (let i = 0; i < retries; i++) {
    try {
      return fs.readFileSync(filePath, 'utf8');
    } catch (err) {
      if (err.code === 'EBUSY' && i < retries - 1) {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
        continue;
      }
      throw err;
    }
  }
}

function checkLinks(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      checkLinks(full);
    } else if (entry.name.endsWith('.md')) {
      const content = readFileWithRetry(full);
      const linkMatches = content.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g);
      for (const m of linkMatches) {
        const link = m[2];
        if (link.startsWith('http') || link.startsWith('#') || link.startsWith('mailto:') || link.startsWith('agent-host-session:')) continue;
        const cleanLink = link.split('#')[0];
        if (!cleanLink) continue;
        const target = path.resolve(path.dirname(full), cleanLink);
        if (!fs.existsSync(target)) {
          console.warn(`Broken link in ${path.relative(process.cwd(), full)}: ${link} -> ${path.relative(process.cwd(), target)}`);
          brokenCount++;
        }
      }
    }
  }
}

checkLinks('.github');
console.log(`Link check complete. Broken links: ${brokenCount}`);
if (brokenCount > 0) process.exit(1);
