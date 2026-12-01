// Browser-compatible, lossless Float32 wire codec. Morphs store absolute
// replacements; decoding performs no delta arithmetic or intermediate round.
export const ORIGINAL_HEAD_SCHEMA_V1='original-cartoon-head-v1';
export const ORIGINAL_HEAD_SCHEMA_V2='original-cartoon-head-v2';
export const ORIGINAL_HEAD_ENCODING='sparse-absolute-float32-v1';
const scalar=new Float32Array(1),word=new Uint32Array(scalar.buffer);
const bits=value=>{scalar[0]=value;return word[0];};
const own=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
function finiteNumbers(value,seen=new WeakSet()){
 if(typeof value==='number'){if(!Number.isFinite(value))throw Error('Finite JSON numbers required');return;}
 if(!value||typeof value!=='object'||seen.has(value))return;
 seen.add(value);for(const item of Array.isArray(value)?value:Object.values(value))finiteNumbers(item,seen);
}
function floatArray(values,length,label){
 if(!(Array.isArray(values)||values instanceof Float32Array)||values.length!==length||Array.from(values).some(value=>typeof value!=='number'||!Number.isFinite(value)||!Number.isFinite(Math.fround(value))))throw Error('Invalid finite Float32 '+label);
 return new Float32Array(values);
}
export function shortestFloat32(value){
 if(typeof value!=='number'||!Number.isFinite(value)||!Number.isFinite(Math.fround(value)))throw Error('Finite Float32 value required');
 const target=Math.fround(value),targetBits=bits(target);if(Object.is(target,-0))return -0;
 let best=target,size=JSON.stringify(target).length;
 for(let precision=1;precision<=9;precision++){
  const candidate=Number(target.toPrecision(precision)),length=JSON.stringify(candidate).length;
  if(length<size&&bits(candidate)===targetBits){best=candidate;size=length;}
 }
 return best;
}
export function stringifyOriginalHead(value){
 finiteNumbers(value);
 const encode=item=>{
  if(typeof item==='number')return Object.is(item,-0)?'-0':JSON.stringify(item);
  if(item===null||typeof item==='string'||typeof item==='boolean')return JSON.stringify(item);
  if(Array.isArray(item)||item instanceof Float32Array)return '['+Array.from(item,encode).join(',')+']';
  if(item&&typeof item==='object')return '{'+Object.entries(item).map(([key,value])=>JSON.stringify(key)+':'+encode(value)).join(',')+'}';
  throw Error('Only JSON values are supported');
 };
 return encode(value);
}
function sparseAbsolute(base,target){
 const result=[];
 for(let offset=0;offset<base.length;offset+=3)if([0,1,2].some(axis=>bits(base[offset+axis])!==bits(target[offset+axis])))result.push(offset/3,...[0,1,2].map(axis=>shortestFloat32(target[offset+axis])));
 return result;
}
function decodeSparse(base,rows,label){
 if(!Array.isArray(rows)||rows.length%4)throw Error('Invalid sparse absolute '+label);
 const result=base.slice();let previous=-1;
 for(let offset=0;offset<rows.length;offset+=4){
  const index=rows[offset];if(!Number.isInteger(index)||index<=previous||index<0||index>=base.length/3)throw Error('Sparse absolute vertices must be unique and increasing');previous=index;
  for(let axis=0;axis<3;axis++){const value=rows[offset+axis+1];if(typeof value!=='number'||!Number.isFinite(value)||!Number.isFinite(Math.fround(value)))throw Error('Invalid finite sparse absolute scalar');result[index*3+axis]=value;}
 }
 return result;
}
export function decodeOriginalHeadPart(source,{schema,geometryEncoding}={}){
 if(schema===ORIGINAL_HEAD_SCHEMA_V1)return source;
 if(schema!==ORIGINAL_HEAD_SCHEMA_V2||geometryEncoding!==ORIGINAL_HEAD_ENCODING)throw Error('Unsupported original head encoding');
 if(!source||!Array.isArray(source.positions)||source.positions.length%3)throw Error('Invalid original head source');
 const count=source.positions.length/3;if(count<3)throw Error('Original head needs at least three vertices');
 const positions=floatArray(source.positions,count*3,'positions'),normals=floatArray(source.normals,count*3,'normals'),uvs=floatArray(source.uvs,count*2,'uvs');
 if(!Array.isArray(source.morphs))throw Error('Invalid original morph slots');
 const morphs=source.morphs.map(morph=>{
  if(!morph||own(morph,'positions')||own(morph,'normals')||!own(morph,'positionOverrides')||!own(morph,'normalOverrides'))throw Error('Ambiguous sparse absolute morph');
  const {positionOverrides,normalOverrides,...metadata}=morph;
  return {...metadata,positions:decodeSparse(positions,positionOverrides,'positions'),normals:decodeSparse(normals,normalOverrides,'normals')};
 });
 return {...source,positions,normals,uvs,morphs};
}
export function encodeOriginalHeadPack(pack){
 finiteNumbers(pack);if(pack.schema!==ORIGINAL_HEAD_SCHEMA_V1||!pack.actors||own(pack,'geometryEncoding'))throw Error('Explicit original-head schema 1 input required');
 const encoded=structuredClone(pack),stats={parts:{},basisScalars:0,denseMorphScalars:0,sparseMorphRows:0};
 encoded.schema=ORIGINAL_HEAD_SCHEMA_V2;encoded.geometryEncoding=ORIGINAL_HEAD_ENCODING;
 for(const [actor,parts]of Object.entries(pack.actors))for(const [part,source]of Object.entries(parts)){
  if(!Array.isArray(source.positions)||source.positions.length%3)throw Error('Invalid original head positions');
  const count=source.positions.length/3,positions=floatArray(source.positions,count*3,'positions'),normals=floatArray(source.normals,count*3,'normals'),uvs=floatArray(source.uvs,count*2,'uvs'),target=encoded.actors[actor][part];
  if(!Array.isArray(source.morphs))throw Error('Invalid original morph slots');
  target.positions=Array.from(positions,shortestFloat32);target.normals=Array.from(normals,shortestFloat32);target.uvs=Array.from(uvs,shortestFloat32);
  const countStats={vertices:count,basisScalars:positions.length+normals.length+uvs.length,denseMorphScalars:0,sparseMorphRows:0};
  target.morphs=source.morphs.map(morph=>{
   if(own(morph,'positionOverrides')||own(morph,'normalOverrides'))throw Error('Ambiguous source morph');
   const {positions:fullPositions,normals:fullNormals,...metadata}=morph;
   const positionOverrides=sparseAbsolute(positions,floatArray(fullPositions,count*3,'morph positions')),normalOverrides=sparseAbsolute(normals,floatArray(fullNormals,count*3,'morph normals'));
   countStats.denseMorphScalars+=count*6;countStats.sparseMorphRows+=(positionOverrides.length+normalOverrides.length)/4;
   return {...metadata,positionOverrides,normalOverrides};
  });
  stats.parts[actor+'/'+part]=countStats;for(const key of ['basisScalars','denseMorphScalars','sparseMorphRows'])stats[key]+=countStats[key];
 }
 const text=stringifyOriginalHead(encoded),parsed=JSON.parse(text);
 // The encoder itself refuses any bit or metadata change after wire parsing.
 assertOriginalHeadEquivalent(pack,parsed);
 return {pack:parsed,text,stats};
}
function metadataPart(source){const {positions,normals,uvs,morphs,...metadata}=source;return {...metadata,morphs:morphs.map(({positions,normals,positionOverrides,normalOverrides,...meta})=>meta)};}
export function assertOriginalHeadEquivalent(original,encoded){
 const {schema:a,geometryEncoding:b,actors:originalActors,...originalMetadata}=original,{schema:c,geometryEncoding:d,actors:encodedActors,...encodedMetadata}=encoded;
 if(stringifyOriginalHead(originalMetadata)!==stringifyOriginalHead(encodedMetadata)||JSON.stringify(Object.keys(originalActors))!==JSON.stringify(Object.keys(encodedActors)))throw Error('Original head metadata changed');
 for(const [actor,parts]of Object.entries(originalActors)){
  if(JSON.stringify(Object.keys(parts))!==JSON.stringify(Object.keys(encodedActors[actor])))throw Error('Original head parts changed');
  for(const [part,source]of Object.entries(parts)){
   const decoded=decodeOriginalHeadPart(encodedActors[actor][part],{schema:c,geometryEncoding:d});
   if(stringifyOriginalHead(metadataPart(source))!==stringifyOriginalHead(metadataPart(decoded)))throw Error('Original part metadata changed');
   const same=(left,right)=>left.length===right.length&&Array.from(left).every((value,index)=>bits(value)===bits(right[index]));
   for(const key of ['positions','normals','uvs'])if(!same(source[key],decoded[key]))throw Error('Original basis Float32 bits changed');
   if(source.morphs.length!==decoded.morphs.length)throw Error('Original morph slots changed');
   for(let i=0;i<source.morphs.length;i++)for(const key of ['positions','normals'])if(!same(source.morphs[i][key],decoded.morphs[i][key]))throw Error('Original morph Float32 bits changed');
  }
 }
 return true;
}
