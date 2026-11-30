// V1 text-only compaction. Deltas are Float64 addends, not Float32 values.
// Every candidate is accepted only against the exact current Float32 base and
// the original Float32 addition result; normalReference is seeded first.
const float=new Float32Array(1),word=new Uint32Array(float.buffer);
export const float32Bits=value=>{float[0]=value;return word[0];};
const jsonNumber=value=>JSON.parse(JSON.stringify(value));
export function shortestAddend(base,delta){
  if(!Number.isFinite(base)||!Number.isFinite(delta))throw Error('Finite sculpt input required');
  base=Math.fround(base);if(!Number.isFinite(Math.fround(base+delta)))throw Error('Sculpt output must fit finite Float32');const target=float32Bits(base+delta);let best=delta,length=JSON.stringify(delta).length;
  if(float32Bits(base+0)===target){best=0;length=1;}
  for(let precision=1;precision<=17;precision++){
    const candidate=jsonNumber(Number(delta.toPrecision(precision))),size=JSON.stringify(candidate).length;
    if(size<length&&float32Bits(base+candidate)===target){best=candidate;length=size;}
  }
  return best;
}
export function shortestAbsolute(value){
  if(!Number.isFinite(value)||!Number.isFinite(Math.fround(value)))throw Error('Finite Float32 reference required');
  const target=float32Bits(value);let best=value,length=JSON.stringify(value).length;
  if(float32Bits(0)===target){best=0;length=1;}
  for(let precision=1;precision<=9;precision++){
    const candidate=jsonNumber(Number(value.toPrecision(precision))),size=JSON.stringify(candidate).length;
    if(size<length&&float32Bits(candidate)===target){best=candidate;length=size;}
  }
  return best;
}
export function sourcePart(base){const typed=(values,bits)=>bits?new Float32Array(Uint32Array.from(bits).buffer):new Float32Array(values);return{position:typed(base.position,base.bits?.position),normal:typed(base.normal,base.bits?.normal),morphPosition:base.morphPosition.map((v,i)=>typed(v,base.bits?.morphPosition[i])),morphNormal:base.morphNormal.map((v,i)=>typed(v,base.bits?.morphNormal[i]))};}
function validateSparse(delta,attribute){
  if(!Array.isArray(delta)||delta.length%4)throw Error('Invalid sparse sculpt array');
  for(let i=0;i<delta.length;i+=4)if(!Number.isInteger(delta[i])||delta[i]<0||delta[i]*3+2>=attribute.length)throw Error('Invalid sparse vertex');
}
function applySparse(attribute,delta){validateSparse(delta,attribute);for(let i=0;i<delta.length;i+=4)for(let axis=0;axis<3;axis++)attribute[delta[i]*3+axis]+=delta[i+axis+1];}
function seedNormal(attribute,reference){if(!reference)return;validateSparse(reference,attribute);for(let i=0;i<reference.length;i+=4)for(let axis=0;axis<3;axis++)attribute[reference[i]*3+axis]=reference[i+axis+1];}
export function evaluatePart(base,patch){
  const state=sourcePart(base);seedNormal(state.normal,patch.normalReference);
  applySparse(state.position,patch.positionDelta||[]);applySparse(state.normal,patch.normalDelta||[]);
  for(const edit of patch.morphPositionDelta||[])applySparse(state.morphPosition[edit.index],edit.delta);
  for(const edit of patch.morphNormalDelta||[])applySparse(state.morphNormal[edit.index],edit.delta);
  return state;
}
function metadataOnly(patch){
  const clone=structuredClone(patch),mask=array=>array?.map((value,index)=>index%4===0?value:null);
  for(const parts of Object.values(clone.characters))for(const part of Object.values(parts)){
    for(const key of ['positionDelta','normalDelta','normalReference'])if(part[key])part[key]=mask(part[key]);
    for(const key of ['morphPositionDelta','morphNormalDelta'])for(const edit of part[key]||[])edit.delta=mask(edit.delta);
  }
  return JSON.stringify(clone);
}
const equalBits=(a,b)=>a.length===b.length&&a.every((v,i)=>float32Bits(v)===float32Bits(b[i]));
export function compactSculptDeltasV1(patch,bases){
  if(patch.schema!==1)throw Error('Only the unchanged V1 schema is accepted');
  const compact=structuredClone(patch),stats={numbers:0,changedNumbers:0,normalReferenceNumbers:0,parts:{}};
  for(const [character,parts]of Object.entries(compact.characters))for(const [part,change]of Object.entries(parts)){
    const base=bases[character]?.[part];if(!base||base.baseGeometrySHA256!==change.baseGeometrySHA256)throw Error('Exact sculpt base hash mismatch: '+character+'/'+part);
    const state=sourcePart(base),count={numbers:0,changedNumbers:0,normalReferenceNumbers:0};
    const scalar=(value,candidate,normalReference=false)=>{stats.numbers++;count.numbers++;if(value!==candidate){stats.changedNumbers++;count.changedNumbers++;}if(normalReference){stats.normalReferenceNumbers++;count.normalReferenceNumbers++;}return candidate;};
    if(change.normalReference){
      validateSparse(change.normalReference,state.normal);
      for(let i=0;i<change.normalReference.length;i+=4)for(let axis=0;axis<3;axis++){
        const offset=i+axis+1,value=change.normalReference[offset];change.normalReference[offset]=scalar(value,shortestAbsolute(value),true);state.normal[change.normalReference[i]*3+axis]=value;
      }
    }
    const compactSparse=(attribute,delta)=>{
      validateSparse(delta,attribute);
      for(let i=0;i<delta.length;i+=4)for(let axis=0;axis<3;axis++){
        const index=delta[i]*3+axis,value=delta[i+axis+1],before=attribute[index];delta[i+axis+1]=scalar(value,shortestAddend(before,value));attribute[index]=before+value;
      }
    };
    compactSparse(state.position,change.positionDelta||[]);compactSparse(state.normal,change.normalDelta||[]);
    for(const edit of change.morphPositionDelta||[])compactSparse(state.morphPosition[edit.index],edit.delta);
    for(const edit of change.morphNormalDelta||[])compactSparse(state.morphNormal[edit.index],edit.delta);
    stats.parts[character+'/'+part]=count;
  }
  const text=JSON.stringify(compact),parsed=JSON.parse(text);
  if(metadataOnly(patch)!==metadataOnly(parsed))throw Error('Compaction changed indices or metadata');
  for(const [character,parts]of Object.entries(patch.characters))for(const [part,change]of Object.entries(parts)){
    const before=evaluatePart(bases[character][part],change),after=evaluatePart(bases[character][part],parsed.characters[character][part]);
    for(const key of ['position','normal'])if(!equalBits(before[key],after[key]))throw Error('Compaction changed attribute bits');
    for(const key of ['morphPosition','morphNormal'])if(before[key].length!==after[key].length||before[key].some((array,i)=>!equalBits(array,after[key][i])))throw Error('Compaction changed absolute morph bits');
  }
  return{text,stats};
}
