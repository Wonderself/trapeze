// The authoring tool and Vite derive these from the same model, rig and maps.
// No model hashing, cryptography or engine download is needed by the menu.
const identities=typeof __TRAPEZE_CHARACTER_IDENTITIES__==='undefined'?{}:__TRAPEZE_CHARACTER_IDENTITIES__;
export const characterIdentityHash=character=>identities[character]||null;
