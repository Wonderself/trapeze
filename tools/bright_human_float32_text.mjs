// Serialize full-human attributes with the shortest p=1..9 decimal that restores
// the same Float32 bits. This changes text only, after all source/geometry QA.
const ATTRIBUTES=['positions','normal','uv','skinWeight'];
const PARTS=['top','bottom','chest'];
const float=new Float32Array(1),bits=new Uint32Array(float.buffer);
export function float32Bits(value){float[0]=value;return bits[0];}
export function shortestFloat32Number(value){
  if(!Number.isFinite(value)||!Number.isFinite(Math.fround(value)))throw Error('A full-human attribute must fit finite Float32');
  const target=float32Bits(value);let best=value,bestLength=JSON.stringify(value).length;
  for(let precision=1;precision<=9;precision++){
    const candidate=Number(value.toPrecision(precision)),length=JSON.stringify(candidate).length;
    if(length<bestLength&&float32Bits(candidate)===target){best=candidate;bestLength=length;}
  }
  return best;
}
function metadataOnly(pack){
  const clone=structuredClone(pack);
  for(const actor of Object.values(clone.characters))for(const part of PARTS)for(const attribute of ATTRIBUTES)delete actor[part][attribute];
  return JSON.stringify(clone);
}
export function serializeFullHumanFloat32(pack){
  // JSON's existing output semantics are the reference, including its original
  // treatment of signed zero. Source metadata and non-attribute arrays retain
  // exactly the same JSON tokens as the ordinary serializer.
  const original=JSON.parse(JSON.stringify(pack)),compact=structuredClone(original),cache=new Map();
  for(const actor of Object.values(compact.characters))for(const part of PARTS)for(const attribute of ATTRIBUTES){
    actor[part][attribute]=actor[part][attribute].map(value=>{
      if(!cache.has(value))cache.set(value,shortestFloat32Number(value));return cache.get(value);
    });
  }
  const text=JSON.stringify(compact),parsed=JSON.parse(text);
  if(metadataOnly(original)!==metadataOnly(parsed))throw Error('Float32 serialization changed metadata or a non-attribute array');
  for(const [character,actor]of Object.entries(original.characters))for(const part of PARTS)for(const attribute of ATTRIBUTES){
    const before=actor[part][attribute],after=parsed.characters[character][part][attribute];
    if(before.length!==after.length||before.some((value,index)=>float32Bits(value)!==float32Bits(after[index])))throw Error('Float32 serialization changed GPU bits');
  }
  return text;
}
