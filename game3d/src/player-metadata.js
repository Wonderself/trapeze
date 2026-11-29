// Gameplay references only: importing these must not load model JSON, shaders
// or character geometry before the player chooses to start a game.
export const GRIP_Y = 1.92;
export const COM_Y = 0.55;
export const SCAPULA_MAX = 0.035;
export const UPPER_ARM = 0.43;
export const FOREARM = 0.38;
export const CHARACTER_SCALES = Object.freeze({marc:0.92,claire:1.06});
export const characterScale = character => CHARACTER_SCALES[character === 'claire' ? 'claire' : 'marc'];
export const gripSpan = character => 0.34 * characterScale(character);
