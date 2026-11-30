import assert from 'node:assert/strict';
// Test-only observation of one native input, never a way to trigger a figure.
export function verifyNativeFigureRequest(before,after,type,expected){
 assert(['started','queued','rejected'].includes(expected));
 const a=before.routine.figure,b=after.routine.figure;
 for(const key of ['flightId','flightT','duration','pitch','twist','fold'])assert.deepEqual(b[key],a[key],`${type}: input reset ${key}`);
 assert.deepEqual(b.rates,a.rates,`${type}: input reset angular rates`);
 assert.deepEqual(b.completed,a.completed,`${type}: input manufactured a qualified turn`);
 assert.equal(b.pendingPoints,a.pendingPoints,`${type}: input manufactured provisional points`);
 assert.equal(after.score,before.score,`${type}: input changed the bank`);
 if(before.position&&after.position)assert.deepEqual(after.position,before.position,`${type}: input moved physical COM`);
 assert.equal(b.commandCount,a.commandCount+(expected==='rejected'?0:1),`${type}: wrong command admission`);
 if(expected==='rejected')assert.deepEqual(b,a,`${type}: rejected input changed the controller`);
 else if(expected==='started'){
  assert.equal(b.type,type);assert.equal(b.phase,'active');assert.equal(b.queuedType,null);assert.equal(b.lastCommand.type,type);
 }else{
  assert.equal(b.type,a.type,`${type}: queued input interrupted the unfinished first style`);
  assert.equal(b.phase,'active');assert.equal(b.queuedType,type);assert.equal(b.lastCommand.type,'link-queue');
  assert.equal(b.queuedLink.type,type);assert.equal(b.queuedLink.afterType,a.type);assert.equal(b.queuedLink.requestedAt,b.flightT);
  assert(Number.isInteger(b.queuedLink.afterCredit)&&b.queuedLink.afterCredit>0);
 }
 return {type,expected,requestedAt:b.flightT,activeType:b.type,queuedType:b.queuedType};
}
export function verifyQualifiedLink(samples,from,to){
 const activated=samples.find(s=>s.state==='fly'&&s.routine.figure.type===to&&s.routine.figure.lastLink?.to===to);
 assert(activated,`${from}→${to}: an accepted buffer never activated`);
 const f=activated.routine.figure,link=f.lastLink;
 assert.equal(link.from,from);assert(link.requestedAt<link.startedAt);
 const qualified=f.completed.find(e=>e.type===from&&e.qualified&&e.at<=link.startedAt);
 assert(qualified,`${from}→${to}: next style began before a real first qualification`);
 assert(qualified.rotation>=Math.PI*2-.35-1e-5,`${from}: incomplete rotation unlocked the link`);
 assert(f.completed.every(e=>e.type!==to||e.at>=link.startedAt),`${to}: credited before activation`);
 assert(f.sourcePose,`${to}: activation has no measured source pose`);
 return {from,to,requestedAt:link.requestedAt,startedAt:link.startedAt,qualifiedAt:qualified.at,rotation:qualified.rotation};
}
