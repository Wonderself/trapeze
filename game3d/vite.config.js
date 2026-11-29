import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
export const isPublicRuntimeAsset = file => file !== 'public/sw.js' && !file.slice('public/'.length).split('/').some(part => part.startsWith('.'));
const root = path.dirname(fileURLToPath(import.meta.url));
function walk(relativeDir) {
  return readdirSync(path.join(root, relativeDir), {withFileTypes:true}).flatMap(entry => {
    const relativePath = path.posix.join(relativeDir, entry.name);
    return entry.isDirectory() ? walk(relativePath) : [relativePath];
  });
}
function sourceFingerprint() {
  const hash = createHash('sha256');
  for (const file of ['index.html','package.json','package-lock.json','vite.config.js',...walk('public'),...walk('src')].sort()) {
    hash.update(file); hash.update('\0'); hash.update(readFileSync(path.join(root,file))); hash.update('\0');
  }
  return hash.digest('hex').slice(0,12);
}
const buildId = sourceFingerprint();
const welcomePublic = ['./manifest.json','./icon-192.png','./icon-512.png','./favicon.svg','./fonts/display.woff2','./fonts/interface.woff2'];
export default defineConfig({
  base:'./',
  plugins:[{
    name:'trapeze-offline-assets',
    generateBundle(_options,bundle) {
      const publicAssets = walk('public').filter(isPublicRuntimeAsset).map(file => './' + file.slice(7))
        .map(file => /^\.\/textures\/characters\/[^/]+\.webp$/.test(file) ? file + '?v=' + encodeURIComponent(buildId) : file);
      const emitted = Object.keys(bundle).filter(file => file !== 'precache-assets.json').map(file => './' + file);
      // Vite emits HTML after this hook; include it explicitly in both stages.
      const assets = [...new Set(['./index.html',...publicAssets,...emitted])].sort();
      const welcomeChunks = new Set();
      const visit = file => {
        if (welcomeChunks.has(file)) return;
        const chunk = bundle[file];
        if (chunk?.type !== 'chunk') return;
        welcomeChunks.add(file);
        for (const imported of chunk.imports || []) visit(imported);
      };
      for (const [file,chunk] of Object.entries(bundle)) if (chunk.type === 'chunk' && chunk.isEntry) visit(file);
      // Static HTML photos and authored welcome backgrounds are small images;
      // dynamic engine chunks, meshes, atlases, HDR and audio wait for Play.
      const welcome = [...new Set(['./index.html',...welcomePublic,
        ...[...welcomeChunks].map(file => './' + file),
        ...assets.filter(file => /^\.\/assets\/(?:marc|claire)-(?:320|640)-[^/]+\.webp$/.test(file) || /^\.\/assets\/welcome\/(?:coast-(?:portrait|landscape)\.webp|provenance\.json)$/.test(file)),
        ...[...welcomeChunks].flatMap(file => [...(bundle[file].viteMetadata?.importedCss || [])].map(css => './' + css))
      ])].filter(file => assets.includes(file)).sort();
      this.emitFile({type:'asset',fileName:'precache-assets.json',source:JSON.stringify({version:2,buildId,assets,welcome},null,2)+'\n'});
    }
  }],
  define:{__TRAPEZE_BUILD_ID__:JSON.stringify(buildId)},
  build:{outDir:'dist',target:'es2020',assetsInlineLimit:0}
});
