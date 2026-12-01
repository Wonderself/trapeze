import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import {createOfflinePackRegistry} from './build/offline-packs.js';
import {splitCharacterDataPlugin,getCharacterGeometryAssets} from './build/split-character-data.mjs';
import {requiredCharacterTextureFiles,IS_PIXEL_CHARACTER_PROFILE,PIXEL_RETIRED_CHARACTER_FILES,isInactiveCharacterAsset} from './src/character-render-profile.js';
import {characterIdentities} from '../tools/character_identity.mjs';
import {isInactiveEnvironmentSurfaceAsset,INACTIVE_ENVIRONMENT_SURFACE_FILES} from './src/environment-surface-profile.js';
const activeCharacterTextures=new Set(requiredCharacterTextureFiles().map(file=>'public/textures/characters/'+file));
export const isPublicRuntimeAsset = file => file !== 'public/sw.js' && !file.slice('public/'.length).split('/').some(part => part.startsWith('.')) && !isInactiveEnvironmentSurfaceAsset(file) && !isInactiveCharacterAsset(file) && (!/^public\/textures\/characters\/[^/]+\.webp$/.test(file)||activeCharacterTextures.has(file));
const root = path.dirname(fileURLToPath(import.meta.url));
function walk(relativeDir) {
  return readdirSync(path.join(root, relativeDir), {withFileTypes:true}).flatMap(entry => {
    const relativePath = path.posix.join(relativeDir, entry.name);
    return entry.isDirectory() ? walk(relativePath) : [relativePath];
  });
}
function sourceFingerprint() {
  const hash = createHash('sha256');
  for (const file of ['index.html','package.json','package-lock.json','vite.config.js','../tools/character_identity.mjs',...walk('build'),...walk('public'),...walk('src')].sort()) {
    hash.update(file); hash.update('\0'); hash.update(readFileSync(path.join(root,file))); hash.update('\0');
  }
  return hash.digest('hex').slice(0,12);
}
const buildId = sourceFingerprint();
const welcomePublic = ['./manifest.json','./icon-192.png','./icon-512.png','./favicon.svg','./fonts/display.woff2','./fonts/interface.woff2'];
export default defineConfig({
  base:'./',
  plugins:[splitCharacterDataPlugin(),{
    name:'trapeze-offline-assets',
    transformIndexHtml(){return[{tag:'meta',attrs:{name:'trapeze-build',content:buildId},injectTo:'head'}];},
    // Vite copies publicDir independently of generateBundle. Remove only this
    // explicit historical-map allowlist from the fresh generated output, so
    // retired relief data cannot bloat public delivery or the complete cache.
    // Original source files and their provenance remain untouched in Git.
    writeBundle(options) {
      const output=path.resolve(root,options.dir||'dist');
      for(const file of INACTIVE_ENVIRONMENT_SURFACE_FILES){
        if(!/^textures\/(?:coast|geology)\/[A-Za-z0-9_-]+\.webp$/.test(file))throw Error('Invalid inactive environment map path');
        rmSync(path.join(output,file),{force:true});
      }
      if(IS_PIXEL_CHARACTER_PROFILE)for(const file of PIXEL_RETIRED_CHARACTER_FILES){
        if(!/^(?:textures\/characters\/(?:marc|claire)-(?:face-color|face-surface|hair|top|bottom)\.webp|textures\/characters\/atlas-provenance\.json|licenses\/(?:child-cast|sport-textiles)\.json)$/.test(file))throw Error('Invalid inactive Pixel14 character path');
        rmSync(path.join(output,file),{force:true});
      }
    },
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
      const welcomeEntries=Object.entries(bundle).filter(([,chunk])=>chunk.type==='chunk'&&chunk.isEntry&&chunk.facadeModuleId?.split('?')[0]===path.join(root,'index.html'));
      if(welcomeEntries.length!==1)throw Error('One exact HTML welcome entry required');
      for(const [file] of welcomeEntries)visit(file);
      // Static HTML photos and authored welcome backgrounds are small images;
      // dynamic engine chunks, meshes, atlases, HDR and audio wait for Play.
      const welcome = [...new Set(['./index.html',...welcomePublic,
        ...[...welcomeChunks].map(file => './' + file),
        ...assets.filter(file => /^\.\/assets\/(?:marc|claire)-(?:320|640)-[^/]+\.webp$/.test(file) || /^\.\/assets\/wordmark-stacked-[^/]+\.svg$/.test(file) || /^\.\/assets\/welcome\/(?:coast-(?:portrait|landscape)\.webp|provenance\.json)$/.test(file)),
        ...[...welcomeChunks].flatMap(file => [...(bundle[file].viteMetadata?.importedCss || [])].map(css => './' + css))
      ])].filter(file => assets.includes(file)).sort();
      const environmentAssets=JSON.parse(readFileSync(path.join(root,'src/environment-assets.json'),'utf8'));
      const environmentGeology=JSON.parse(readFileSync(path.join(root,'src/environment-geology.json'),'utf8'));
      const registry=createOfflinePackRegistry({assets,welcome,environmentAssets,environmentGeology,characterGeometryAssets:getCharacterGeometryAssets(bundle)});
      this.emitFile({type:'asset',fileName:'precache-assets.json',source:JSON.stringify({version:2,buildId,assets,welcome,...registry},null,2)+'\n'});
    }
  }],
  define:{__TRAPEZE_BUILD_ID__:JSON.stringify(buildId),__TRAPEZE_CHARACTER_IDENTITIES__:JSON.stringify(characterIdentities(root))},
  build:{outDir:'dist',target:'es2020',assetsInlineLimit:0}
});
