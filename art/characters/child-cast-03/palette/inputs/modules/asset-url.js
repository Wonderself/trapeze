// Node rig tests import the same materials without Vite's compile-time define.
export const ASSET_BUILD_ID=typeof __TRAPEZE_BUILD_ID__==='undefined'?'dev':__TRAPEZE_BUILD_ID__;
export const characterTextureUrl=file=>`./textures/characters/${file}?v=${encodeURIComponent(ASSET_BUILD_ID)}`;
