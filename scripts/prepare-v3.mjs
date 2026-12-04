import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = '1493d55fe508bb1547ac441f24472b3ca5015da2';
const assets = ['index.html', 'styles.css', 'domain.js', 'store.js', 'app.js'];
const destination = path.join(root, 'dist', 'v3');
await mkdir(destination, { recursive: true });
const unexpected = (await readdir(destination)).filter(name => !assets.includes(name));
if (unexpected.length) throw new Error(`Unexpected files in V3 output: ${unexpected.join(', ')}`);
const files = [];
for (const name of assets) {
  const bytes = execFileSync('git', ['show', `${source}:frontend/${name}`], {
    cwd: root, maxBuffer: 8 * 1024 * 1024,
  });
  await writeFile(path.join(destination, name), bytes);
  files.push({ file: name, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
}
const manifest = {
  prototype: 'V3', status: 'prepared-local-only', branch: 'a4-living-liushuxin',
  source_commit: source, evaluated_implementation_commit: '6b2e2e51d278727241110493c1dfc93259032580',
  application_modified: false, public_url: null, static_directory: 'dist/v3', files,
};
await mkdir(path.join(root, 'build', 'v3'), { recursive: true });
await writeFile(path.join(root, 'build', 'v3', 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Prepared V3 from ${source}: ${files.length} unchanged assets in dist/v3.`);
console.log('Local only: no push, Site registration, publication or deployment was performed.');
