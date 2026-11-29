import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));

function walk(relativeDir) {
  const absoluteDir = path.join(root, relativeDir);
  return readdirSync(absoluteDir, { withFileTypes: true })
    .flatMap(entry => {
      const relativePath = path.posix.join(relativeDir, entry.name);
      return entry.isDirectory() ? walk(relativePath) : [relativePath];
    });
}

function sourceFingerprint() {
  const files = [
    'index.html',
    'package.json',
    'package-lock.json',
    'vite.config.js',
    ...walk('public'),
    ...walk('src'),
  ].sort();
  const hash = createHash('sha256');
  for (const file of files) {
    hash.update(file);
    hash.update('\0');
    hash.update(readFileSync(path.join(root, file)));
    hash.update('\0');
  }
  return hash.digest('hex').slice(0, 12);
}

const buildId = sourceFingerprint();

// Relative assets keep the build portable across GitHub Pages, Coolify and file previews.
export default defineConfig({
  base: './',
  plugins: [{
    name: 'trapeze-offline-assets',
    generateBundle(_options,bundle) {
      const publicAssets = walk('public').filter(file => file !== 'public/sw.js')
        .map(file => './' + file.slice('public/'.length))
        .map(file=>/^\.\/textures\/characters\/[^/]+\.webp$/.test(file)?`${file}?v=${encodeURIComponent(buildId)}`:file);
      // Dynamic imports and imported responsive photos are emitted by Vite,
      // not copied from public/. Every emitted file must survive first Play
      // offline, including a character that was never selected online.
      const emitted=Object.keys(bundle).filter(file=>file!=='precache-assets.json').map(file=>'./'+file);
      const assets=[...new Set([...publicAssets,...emitted])].sort();
      this.emitFile({type:'asset',fileName:'precache-assets.json',source:JSON.stringify({version:1,assets},null,2)+'\n'});
    },
  }],
  define: {
    __TRAPEZE_BUILD_ID__: JSON.stringify(buildId),
  },
  build: {
    outDir: 'dist',
    target: 'es2020',
    assetsInlineLimit: 0,
  },
});
