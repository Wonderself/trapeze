// Node-only bridge: install the byte-pinned archive for a deliberate authoring
// reference. The runtime never imports this module or its source reader.
import {setAuthoringLegacyWardrobe} from '../game3d/src/native-wardrobe-source.js';
import {readLegacyWardrobeSource} from './legacy_wardrobe_source.mjs';
export function installLegacyWardrobeForAuthoring(){
  return setAuthoringLegacyWardrobe(readLegacyWardrobeSource());
}
