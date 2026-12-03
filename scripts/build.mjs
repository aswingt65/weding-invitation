import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
await fs.mkdir(root, { recursive: true });
// Groom source is intentionally retained in src/groom, but it is not part of
// the public build. Clear any output left by an earlier two-card build.
for (const relative of [
  'groom',
  '_next/static/chunks/app/groom-page.js',
  '_next/static/css/groom.css',
]) await fs.rm(path.join(root, relative), { recursive: true, force: true });
await fs.cp('reference', root, { recursive: true });
await fs.copyFile('src/index.html', path.join(root, 'index.html'));
await fs.copyFile('src/invitation.js', path.join(root, '_next/static/chunks/app/page-d58aa943c3352356.js'));
await fs.copyFile('src/styles.css', path.join(root, '_next/static/css/ca116a08f154ead5.css'));
await fs.cp('src/assets', path.join(root, 'assets'), {
  recursive: true,
  filter: (source) => !path.basename(source).startsWith('groom-'),
});
for (const asset of [
  'groom-aa-wax-seal.png',
  'groom-blue-cover.md',
  'groom-blue-glitter-landscape.png',
  'groom-blue-glitter.jpg',
  'groom-letter-background.md',
  'groom-letter-blue.jpg',
]) await fs.rm(path.join(root, 'assets', asset), { force: true });
console.log('Built the bride invitation in dist/. Groom source remains in src/groom and is excluded.');
