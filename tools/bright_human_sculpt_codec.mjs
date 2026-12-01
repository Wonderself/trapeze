// Experimental schema 2: one Float64 sum before the final Float32 assignment.
// A residual is never assumed to be Float32. Every scalar is solved against
// fround(baseF32 + (commonAddend + residual)), then checked after JSON reparse.
import{float32Bits,sourcePart,evaluatePart}from'./bright_human_sculpt_scalars.mjs';
export const MORPH_ENCODING='common-addend-plus-residual-one-f32-v1';
const asJSON=value=>JSON.parse(JSON.stringify(value));
class UnrepresentableResidual extends Error{}
function finiteJSONNumbers(value,seen=new WeakSet()){
 if(typeof value==='number'){if(!Number.isFinite(value))throw Error('Finite sculpt input required before JSON serialization');return;}
 if(!value||typeof value!=='object'||seen.has(value))return;
 seen.add(value);
 for(const child of Array.isArray(value)?value:Object.values(value))finiteJSONNumbers(child,seen);
}
function sparseMap(array,count){
 const map=new Map();let previous=-1;if(array.length%4)throw Error('Invalid sparse array');
 for(let offset=0;offset<array.length;offset+=4){const i=array[offset];if(!Number.isInteger(i)||i<0||i>=count||i<=previous)throw Error('Unique valid sparse vertices required');map.set(i,array.slice(offset+1,offset+4));previous=i;}
 return map;
}
function shortestResidual(base,common,target,originalDelta){
 const targetBits=float32Bits(target),valid=value=>Number.isFinite(value)&&float32Bits(base+(common+value))===targetBits;
 if(valid(0))return 0;
 const seeds=[originalDelta-common,(target-base)-common,...(targetBits===0x80000000?[-Number.MIN_VALUE]:[])];let best=null,length=Infinity;
 for(const seed of seeds){
  if(!Number.isFinite(seed))continue;
  const candidates=[seed,...Array.from({length:17},(_,i)=>Number(seed.toPrecision(i+1)))];
  for(const raw of candidates){const value=asJSON(raw),size=JSON.stringify(value).length;if(size<length&&valid(value)){best=value;length=size;}}
 }
 if(best===null)throw new UnrepresentableResidual('No exact scalar residual is representable for this factorization');return best;
}
function factorMorph(base,original,common,omitted=new Set(),failures=null){
 const old=sparseMap(original,base.length/3),shared=sparseMap(common,base.length/3),ids=[...new Set([...old.keys(),...shared.keys()])].sort((a,b)=>a-b),result=[];
 for(const i of ids){const a=old.get(i),b=shared.get(i),residual=[];
  // A failed common row is excluded for every key. Its original row (including
  // absence) is retained so untouched signed zero never receives a write.
  if(omitted.has(i)){if(a)result.push(i,...a);continue;}
  try{for(let axis=0;axis<3;axis++){const value=base[i*3+axis],delta=a?.[axis]??0,target=a?Math.fround(value+delta):value;residual.push(shortestResidual(value,b?.[axis]??0,target,delta));}}
  catch(error){if(!(error instanceof UnrepresentableResidual)||!failures||!shared.has(i))throw error;failures.add(i);continue;}
  // A zero row can still be observable when its write changes -0 to +0.
  const zeroWrite=old.has(i)&&!shared.has(i)&&[0,1,2].some(axis=>float32Bits(base[i*3+axis])!==float32Bits(Math.fround(base[i*3+axis]+(a?.[axis]??0))));
  if(residual.some(value=>value!==0)||zeroWrite)result.push(i,...residual);
 }
 return result;
}
export function applyCombined(attribute,common,residual){
 const shared=sparseMap(common||[],attribute.length/3),extra=sparseMap(residual||[],attribute.length/3);
 for(const i of new Set([...shared.keys(),...extra.keys()]))for(let axis=0;axis<3;axis++)attribute[i*3+axis]+=(shared.get(i)?.[axis]??0)+(extra.get(i)?.[axis]??0);
}
export function evaluateFactorV2(base,part){
 const state=sourcePart(base),basis=evaluatePart(base,{...part,morphPositionDelta:[],morphNormalDelta:[]});state.position=basis.position;state.normal=basis.normal;
 for(const edit of part.morphPositionDelta||[])applyCombined(state.morphPosition[edit.index],part.morphPositionCommonDelta??part.positionDelta,edit.delta);
 for(const edit of part.morphNormalDelta||[])applyCombined(state.morphNormal[edit.index],part.morphNormalCommonDelta??part.normalDelta,edit.delta);
 return state;
}
const sameBits=(a,b)=>a.length===b.length&&a.every((value,i)=>float32Bits(value)===float32Bits(b[i]));
function witnessesOnly(pack){
 const clone=structuredClone(pack);delete clone.schema;delete clone.morphDeltaEncoding;
 for(const parts of Object.values(clone.characters))for(const part of Object.values(parts)){
  delete part.morphPositionCommonDelta;delete part.morphNormalCommonDelta;
  for(const key of['morphPositionDelta','morphNormalDelta'])for(const edit of part[key]||[])edit.delta=[];
 }
 return JSON.stringify(clone);
}
export function factorSculptDeltasV2(patch,bases,mode='basis'){
 if(patch.schema!==1||!['basis','first-morph'].includes(mode))throw Error('Explicit V1 input and factorization mode required');
 // The baseline is the schema 1 JSON consumed by the runtime, rather than the
 // compiler's pre-serialization object: JSON changes -0 addends to +0.
 finiteJSONNumbers(patch);
 patch=asJSON(patch);
 const result=structuredClone(patch);result.schema=2;result.morphDeltaEncoding=MORPH_ENCODING;const stats={mode,originalMorphRows:0,residualMorphRows:0,explicitCommonRows:0,excludedCommonRows:0,parts:{}};
 for(const [character,parts]of Object.entries(result.characters))for(const [part,change]of Object.entries(parts)){
  const base=bases[character]?.[part];if(!base||base.baseGeometrySHA256!==change.baseGeometrySHA256)throw Error('Exact original factory base required');
  const state=sourcePart(base),count={originalMorphRows:0,residualMorphRows:0,explicitCommonRows:0,excludedCommonRows:0};
  for(const [kind,listKey,basisKey,commonKey]of [['morphPosition','morphPositionDelta','positionDelta','morphPositionCommonDelta'],['morphNormal','morphNormalDelta','normalDelta','morphNormalCommonDelta']]){
   const edits=change[listKey]||[];if(!edits.length)continue;
   let common=mode==='first-morph'&&edits.length>1?structuredClone(edits[0].delta):change[basisKey]||[];
   const indices=new Set(),excluded=new Set(),factored=[];
   for(const edit of edits){if(indices.has(edit.index)||!state[kind][edit.index])throw Error('Unique valid absolute morph required');indices.add(edit.index);count.originalMorphRows+=edit.delta.length/4;factored.push(factorMorph(state[kind][edit.index],edit.delta,common,new Set(),excluded));}
   if(excluded.size){common=common.filter((_,index)=>!excluded.has(common[index-index%4]));count.excludedCommonRows+=excluded.size;}
   if((mode==='first-morph'&&edits.length>1)||excluded.size){change[commonKey]=common;count.explicitCommonRows+=common.length/4;}
   for(let i=0;i<edits.length;i++){const edit=edits[i];edit.delta=excluded.size?factorMorph(state[kind][edit.index],edit.delta,common,excluded):factored[i];count.residualMorphRows+=edit.delta.length/4;}
  }
  stats.parts[character+'/'+part]=count;for(const key of['originalMorphRows','residualMorphRows','explicitCommonRows','excludedCommonRows'])stats[key]+=count[key];
 }
 const text=JSON.stringify(result),parsed=JSON.parse(text);
 if(witnessesOnly(patch)!==witnessesOnly(parsed))throw Error('Factorization changed source witnesses, basis/normal deltas, metadata, UV/index or morph names');
 for(const [character,parts]of Object.entries(patch.characters))for(const [part,original]of Object.entries(parts)){
  const before=evaluatePart(bases[character][part],original),after=evaluateFactorV2(bases[character][part],parsed.characters[character][part]);
  for(const key of['position','normal'])if(!sameBits(before[key],after[key]))throw Error('Factorization changed basis/normal bits');
  for(const key of['morphPosition','morphNormal'])if(before[key].some((array,i)=>!sameBits(array,after[key][i])))throw Error('Factorization changed absolute morph bits');
 }
 return{text,stats};
}
