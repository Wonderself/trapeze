// Current source gate: the original FULL21 authoring verifier remains a pinned
// physical reference. Pixel14 separately qualifies its actual rendered source.
import fs from 'node:fs';
import {runPhysicalReferenceQualification,verifyPixel14Source} from './pixel14_source_verify.mjs';
const args=process.argv.slice(2);
const profile=JSON.parse(fs.readFileSync(new URL('../game3d/src/character-render-profile.json',import.meta.url),'utf8'));
const report=profile.mode==='pixel'?await verifyPixel14Source(args):runPhysicalReferenceQualification(args);
const output=args.find(value=>value.startsWith('--report='))?.slice('--report='.length);
if(output){const {mkdirSync,writeFileSync}=fs;const {dirname,resolve}=await import('node:path');mkdirSync(dirname(resolve(output)),{recursive:true});writeFileSync(output,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify(report));
