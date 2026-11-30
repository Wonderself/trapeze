// Explicit, intentionally conspicuous pipeline witness; NOT an approved face.
import fs from 'node:fs';
const [snapshotPath,output,character='marc']=process.argv.slice(2);
if(!snapshotPath||!output)throw Error('Usage: node tools/bright_human_diagnostic.mjs SNAPSHOT.json EDITS.json [marc]');
const snapshot=JSON.parse(fs.readFileSync(snapshotPath,'utf8')),parts={};
for(const part of ['head','chest','top']){
  const source=snapshot.characters[character].parts[part],deltas=[];
  for(let i=0;i<source.vertexCount;i++){
    const[x,y,z]=source.position.slice(i*3,i*3+3);let delta;
    if(part==='head'){
      const w=y<-.075&&y>-.225&&z>.075?Math.exp(-.5*((x/.075)**2+((y+.163)/.052)**2+((z-.135)/.10)**2)):0;
      delta=[.003*w,-.018*w,.045*w];
    }else{
      const side=Math.sign(x),arm=Math.abs(x)>.19;
      const shoulder=arm?Math.exp(-.5*(((Math.abs(x)-.34)/.10)**2+((y-.87)/.13)**2)):0;
      const forearm=arm?Math.exp(-.5*(((Math.abs(x)-.61)/.085)**2+((y-.58)/.10)**2)):0;
      delta=[side*(.022*shoulder+.015*forearm),0,.016*shoulder+.034*forearm];
    }
    if(Math.hypot(...delta)>1e-7)deltas.push([i,...delta]);
  }
  parts[part]=deltas;
}
fs.writeFileSync(output,JSON.stringify({schema:1,purpose:'Wave-1 pipeline diagnostic, not production-approved design',character,parts})+'\n');
console.log(JSON.stringify({output,moved:Object.fromEntries(Object.entries(parts).map(([part,delta])=>[part,delta.length]))}));
