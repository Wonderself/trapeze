// Test-only geometry metrology replay. The source archives pin the final
// articulated pose; they do not freeze the game's evolving temporal sampler.
import assert from 'node:assert/strict';
export function frozenNativePoseContext(fixture,record){
 assert.equal(record.nativeFrame,fixture.nativeFrame);assert.equal(record.state,fixture.state);assert.equal(record.sampleTime,fixture.time);
 const source=structuredClone(record.pose);
 // actualHands are measured AFTER IK/bar interpolation, not authoring goals.
 delete source.actualHands;
 const context={...fixture.context};
 if(fixture.state==='fly'){
  context.figurePose=source;context.figure={type:source.figureType||fixture.type,phase:'active',age:0,pitch:source.pitch,twist:source.twist,fold:source.tuck,rates:{pitch:source.pitchRate,twist:fixture.context.figure?.rates?.twist||0}};
 }else{
  assert.equal(fixture.state,'swing','Only recorded free/attached poses are qualified by this helper');
  // The existing zero-age incoming-pose path copies the complete attached
  // posture. This is explicitly a static snapshot transfer, NOT a new catch
  // at the original event time; original root/COM/bar goals stay unchanged.
  context.phase='catch';context.catchAge=0;context.incomingPose=source;context.figure=null;
  context.attitudeAngle=source.pitch;context.twistAngle=source.twist;
 }
 assert.deepEqual(context.com,fixture.context.com);assert.deepEqual(context.gripBar,fixture.context.gripBar);assert.deepEqual(context.gripTargets,fixture.context.gripTargets);
 return context;
}
