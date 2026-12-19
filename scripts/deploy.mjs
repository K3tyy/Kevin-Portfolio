// Builds the portfolio and publishes it to the root of https://ketistudios.com.
//
// The domain is served by GitHub Pages from the K3tyy/ketistudios.com repo. That repo also holds
// the ErasmusGo app (erasmusgo/ and the root 404.html) and the Ajde! app (ajde/), which have their
// own deploys. This script only replaces the files it published last time (listed in
// .portfolio-files in that repo) and stops if it would overwrite anything else.
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'https://github.com/K3tyy/ketistudios.com.git';
const MANIFEST = '.portfolio-files';
// The site's home page is always the portfolio.
const ALWAYS_OWNED = ['index.html'];

// Vite's build fails on Windows when the drive letter is lower case (d:\ instead of D:\).
const root = fileURLToPath(new URL('..', import.meta.url)).replace(/^[a-z]:/, (d) => d.toUpperCase());
const dist = path.join(root, 'dist');
const git = (args, cwd) => execFileSync('git', args, { cwd, stdio: 'inherit' });

execSync('npx vite build', { cwd: root, stdio: 'inherit' });

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ketistudios-deploy-'));
try {
  git(['clone', '--depth', '1', REPO, dir]);

  const manifestPath = path.join(dir, MANIFEST);
  const previous = fs.existsSync(manifestPath)
    ? fs.readFileSync(manifestPath, 'utf8').split('\n').filter(Boolean)
    : [];
  const owned = new Set([...previous, ...ALWAYS_OWNED]);
  const next = fs.readdirSync(dist);

  const clash = next.filter((name) => !owned.has(name) && fs.existsSync(path.join(dir, name)));
  if (clash.length > 0) {
    throw new Error(`Stopped: this would overwrite files that are not the portfolio's: ${clash.join(', ')}`);
  }

  for (const name of previous) fs.rmSync(path.join(dir, name), { recursive: true, force: true });
  for (const name of next) fs.cpSync(path.join(dist, name), path.join(dir, name), { recursive: true });
  fs.writeFileSync(manifestPath, `${next.join('\n')}\n`);

  git(['add', '-A'], dir);
  const changed = execFileSync('git', ['status', '--porcelain'], { cwd: dir }).toString().trim();
  if (!changed) {
    console.log('Nothing changed; the site is already up to date.');
  } else {
    git(['commit', '-q', '-m', `Deploy Keti Studios portfolio ${new Date().toISOString().slice(0, 16)}`], dir);
    git(['push', 'origin', 'HEAD'], dir);
    console.log('Published to https://ketistudios.com (live within a minute or two).');
  }
} finally {
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
}
