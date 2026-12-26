const assert=require('assert'); const c=require('../js/core.js');
let sr=1000, s=new Float32Array(3000).fill(0.5); s.fill(0,1000,2000);
let r=c.analyseSamples(s,sr); assert.strictEqual(r.gaps.length,1); assert.ok(r.peakDb>-7&&r.peakDb<-5);
let quiet=c.analyseSamples(new Float32Array(1000).fill(0.01),sr); assert.ok(quiet.score<80); assert.ok(quiet.fixes.join(' ').includes('quiet'));
let loud=c.analyseSamples(new Float32Array(1000).fill(0.99),sr); assert.ok(loud.fixes.join(' ').includes('Peak'));
assert.ok(c.voiceMusicVerdict(-12,-24).verdict.includes('clearly'));
assert.ok(c.voiceMusicVerdict(-18,-20).verdict.includes('hiding'));
console.log('reel-audio-lab tests pass');
