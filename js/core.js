(function(root){
function toDb(v){return v<=0?-Infinity:20*Math.log10(v)}
function analyseSamples(samples,sampleRate,opts){
 opts=opts||{}; var silenceDb=opts.silenceDb==null?-45:opts.silenceDb, minGap=opts.minGapSec||0.35;
 var peak=0,sum=0; for(var i=0;i<samples.length;i++){var a=Math.abs(samples[i]); if(a>peak)peak=a; sum+=samples[i]*samples[i]}
 var rms=samples.length?Math.sqrt(sum/samples.length):0;
 var peakDb=toDb(peak), rmsDb=toDb(rms), loudness=rmsDb-3; // rough integrated estimate, labelled as estimate in UI
 var gaps=[],start=null,thr=Math.pow(10,silenceDb/20);
 for(var j=0;j<samples.length;j++){var quiet=Math.abs(samples[j])<thr;
  if(quiet&&start===null)start=j;
  if(!quiet&&start!==null){var d=(j-start)/sampleRate; if(d>=minGap)gaps.push({startSec:+(start/sampleRate).toFixed(2),durationSec:+d.toFixed(2)}); start=null}}
 if(start!==null){var d2=(samples.length-start)/sampleRate; if(d2>=minGap)gaps.push({startSec:+(start/sampleRate).toFixed(2),durationSec:+d2.toFixed(2)})}
 var duration=samples.length/sampleRate, silenceTotal=gaps.reduce(function(s,g){return s+g.durationSec},0);
 var target=-14, gain=+(target-loudness).toFixed(1);
 var score=100;
 if(peakDb>-1)score-=25; if(loudness<-20)score-=25; else if(loudness>-11)score-=20;
 score-=Math.min(30,gaps.length*8); if(duration>0&&silenceTotal/duration>0.25)score-=15;
 score=Math.max(0,Math.round(score));
 var fixes=[];
 if(peakDb>-1)fixes.push('Peak is too hot. Lower the master by '+(Math.abs(peakDb)+1).toFixed(1)+' dB to avoid clipping on upload.');
 if(loudness<-20)fixes.push('Too quiet for a phone feed. Raise voice by about '+gain+' dB toward the -14 loudness target.');
 if(loudness>-11)fixes.push('Very loud. Platforms will turn it down, so lower it and keep the punch in the voice instead.');
 if(gaps.length)fixes.push(gaps.length+' silence gap(s) found. Cut or tighten gaps longer than 0.35s, viewers swipe in dead air.');
 if(!fixes.length)fixes.push('Clean levels. Do one final listen on a phone speaker at half volume.');
 fixes.push('Phone speaker check: voice must stay clear without headphones. If music hides words, drop music 6 to 10 dB under voice.');
 return {durationSec:+duration.toFixed(2),peakDb:+peakDb.toFixed(1),rmsDb:+rmsDb.toFixed(1),loudnessEstimate:+loudness.toFixed(1),crestDb:+(peakDb-rmsDb).toFixed(1),suggestedGainDb:gain,gaps:gaps,silenceTotalSec:+silenceTotal.toFixed(2),score:score,fixes:fixes};
}
function voiceMusicVerdict(voiceDb,musicDb){var diff=+(voiceDb-musicDb).toFixed(1);
 if(diff>=8)return{diffDb:diff,verdict:'Voice clearly on top. Good for talking reels.'};
 if(diff>=4)return{diffDb:diff,verdict:'Workable, but test on a phone speaker.'};
 return{diffDb:diff,verdict:'Music is hiding the voice. Drop music by '+(8-diff).toFixed(1)+' dB.'};}
var api={analyseSamples:analyseSamples,voiceMusicVerdict:voiceMusicVerdict,toDb:toDb};
if(typeof module!=='undefined')module.exports=api; root.ReelAudioCore=api;
})(typeof window!=='undefined'?window:globalThis);
