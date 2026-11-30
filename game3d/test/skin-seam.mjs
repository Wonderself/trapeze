import test from 'node:test';
import assert from 'node:assert/strict';
import {createPointMatcher} from '../src/skin-seam.js';

test('a true neck match survives a Float32 split across rounded grid cells',()=>{
 const entry={point:{x:.0000497,y:1.0192001,z:-.0000498}},match=createPointMatcher([entry]);
 assert.equal(match({x:.0000502,y:1.0191998,z:-.0000503}),entry);
 assert.equal(match({x:.000053,y:1.0192001,z:-.0000498}),undefined,'the geometric tolerance is not enlarged');
});
test('neighbour buckets still require actual distance and distant body points are rejected',()=>{
 const entries=[{point:{x:0,y:1.02,z:0}},{point:{x:.0001,y:1.02,z:0}}],match=createPointMatcher(entries);
 assert.equal(match({x:.000099,y:1.02,z:0}),entries[1]);
 assert.equal(match({x:.00005,y:1.02,z:0}),undefined);
 assert.equal(match({x:0,y:-.8,z:0}),undefined);
});
