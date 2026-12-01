// Tiny, engine-free metadata. Safe to read from the static menu/settings.
// A recipe selects existing figures; it never awards a figure or a bonus.
const recipe=(id,label,figures,{accent,airtime='TAP'}={})=>Object.freeze({
 id,label,figures:Object.freeze(figures),accent,airtime,
});
export const AERIAL_COMBOS=Object.freeze([
 recipe('orbit','ORBIT',['tuck','twist'],{accent:'#48ddcf'}),
 recipe('comet','COMET',['layout','corkscrew'],{accent:'#ffbd55'}),
 recipe('scissor','SCISSOR',['pike','star'],{accent:'#f28bc4'}),
 recipe('cyclone','CYCLONE',['corkscrew','twist'],{accent:'#79c9ff'}),
 recipe('firefly','FIREFLY',['star','tuck'],{accent:'#c3ed69',airtime:'HOLD'}),
 recipe('skyline','SKYLINE',['layout','pike'],{accent:'#b8a2ff'}),
]);
export const FREESTYLE_COMBO='freestyle';
export const COMBO_FIGURE_LABELS=Object.freeze({tuck:'FLIP',layout:'LAYOUT',twist:'TWIST',pike:'PIKE',star:'STAR',corkscrew:'CORK'});
export function aerialCombo(id){return AERIAL_COMBOS.find(item=>item.id===id)||null;}
export function aerialComboSequence(id){return aerialCombo(id)?.figures.map(type=>COMBO_FIGURE_LABELS[type]).join(' → ')||'';}
